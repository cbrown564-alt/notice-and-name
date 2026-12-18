import ExactPackage
import Foundation
#if os(iOS)
import UIKit
import LocalAuthentication
#endif

public final class PrivacyModule: ExactPackage {
    private let context: ExactPackageContext
    #if os(iOS)
    private var cover: AppCover?
    #endif

    public init(context: ExactPackageContext) { self.context = context }

    public func later(_ name: String, _ args: [String: Any], preferred: Any?,
                      reply: @escaping ([String: Any]) -> Void) {
        #if os(iOS)
        DispatchQueue.main.async { [self] in
            if cover == nil {
                let scene = context.view?.window?.windowScene
                    ?? UIApplication.shared.connectedScenes
                        .compactMap { $0 as? UIWindowScene }
                        .first { $0.activationState == .foregroundActive || $0.activationState == .foregroundInactive }
                    ?? UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first
                if let scene {
                    cover = AppCover(scene, context)
                }
            }
            guard let cover else { return reply(["error": "InvalidStateError"]) }
            switch name {
            case "privacyStatus": reply(cover.status)
            case "changeLock":
                guard let enabled = args["enabled"] as? Bool else { return reply(["error": "TypeError"]) }
                cover.change(enabled) { message in reply(["message": message]) }
            default: reply(["error": "NotSupportedError"])
            }
        }
        #else
        reply(["ready": true, "ios": false, "enabled": false, "locked": false, "excluded": false, "protectedFiles": false])
        #endif
    }

    public func destroy(_ done: @escaping () -> Void) {
        #if os(iOS)
        DispatchQueue.main.async { [self] in
            cover?.stop()
            cover = nil
            done()
        }
        #else
        done()
        #endif
    }
}

#if os(iOS)
// Exact stores persisted choices in kv, outside app:/data. Mark the directories
// themselves, since Exact replaces files atomically. Include pre-upgrade files.
private struct LocalFiles {
    let marker: URL
    let roots: [URL]
    var excluded = true
    var protectedFiles = true

    init(_ context: ExactPackageContext) throws {
        let fm = FileManager.default
        marker = context.data.appendingPathComponent("app-lock")
        let kv: URL
        if context.agent {
            kv = context.data.deletingLastPathComponent().appendingPathComponent("kv")
        } else {
            let support = try fm.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
            guard let id = Bundle.main.bundleIdentifier else { throw CocoaError(.fileNoSuchFile) }
            kv = support.appendingPathComponent(id).appendingPathComponent("kv")
        }
        roots = [context.data, kv]
        try refreshProtection()
    }

    mutating func refreshProtection() throws {
        let fm = FileManager.default
        excluded = true
        protectedFiles = true
        for var root in roots {
            try fm.createDirectory(at: root, withIntermediateDirectories: true)
            do {
                var values = URLResourceValues()
                values.isExcludedFromBackup = true
                try root.setResourceValues(values)
                root.removeAllCachedResourceValues()
                if try root.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup != true {
                    excluded = false
                }
            } catch { excluded = false }
            protect(root)
        }
    }

    private mutating func protect(_ url: URL) {
        do {
            let fm = FileManager.default
            let type = try url.resourceValues(forKeys: [.isDirectoryKey, .isSymbolicLinkKey])
            guard type.isSymbolicLink != true else { protectedFiles = false; return }
            try fm.setAttributes([.protectionKey: FileProtectionType.complete], ofItemAtPath: url.path)
            if try fm.attributesOfItem(atPath: url.path)[.protectionKey] as? FileProtectionType != .complete {
                protectedFiles = false
            }
            if type.isDirectory == true {
                for item in try fm.contentsOfDirectory(at: url, includingPropertiesForKeys: nil) { protect(item) }
            }
        } catch { protectedFiles = false }
    }

    // Only an absent file means "off". A read error must never disable a lock.
    func enabled() throws -> Bool {
        do { _ = try Data(contentsOf: marker); return true }
        catch CocoaError.fileReadNoSuchFile { return false }
    }

    func setEnabled(_ on: Bool) throws {
        if on { try Data([1]).write(to: marker, options: [.atomic, .completeFileProtection]) }
        else { try FileManager.default.removeItem(at: marker) }
    }
}

// A separate opaque window also covers sheets. The lock is an access check,
// distinct from Data Protection. Never persist an authenticated session.
@MainActor private final class AppCover: NSObject {
    private let window: UIWindow
    private let context: ExactPackageContext
    private let label = UILabel()
    private let button = UIButton(type: .system)
    private var files: LocalFiles?
    private var enabled = true
    private var locked = true
    private var check: LAContext?
    private var unlockError: String?
    private weak var previous: UIWindow?
    private var hiddenWindows: [UIWindow] = []
    private var active: Bool { window.windowScene?.activationState == .foregroundActive }

    var status: [String: Any] {
        ["ready": files != nil, "ios": true, "enabled": enabled, "locked": locked,
         "excluded": files?.excluded == true, "protectedFiles": files?.protectedFiles == true]
    }

    init(_ scene: UIWindowScene, _ context: ExactPackageContext) {
        self.context = context
        window = UIWindow(windowScene: scene)
        super.init()
        window.windowLevel = .alert + 1
        let controller = UIViewController()
        window.rootViewController = controller
        let view = controller.view!
        view.backgroundColor = UIColor { $0.userInterfaceStyle == .dark
            ? UIColor(red: 0.082, green: 0.067, blue: 0.09, alpha: 1)
            : UIColor(red: 0.98, green: 0.965, blue: 0.945, alpha: 1) }
        view.accessibilityViewIsModal = true
        let icon = UIImageView(image: UIImage(systemName: "lock", withConfiguration: UIImage.SymbolConfiguration(pointSize: 34)))
        icon.tintColor = .secondaryLabel
        label.font = .preferredFont(forTextStyle: .body)
        label.adjustsFontForContentSizeCategory = true
        label.textAlignment = .center
        label.numberOfLines = 0
        button.configuration = .filled()
        button.configuration?.cornerStyle = .capsule
        button.configuration?.contentInsets = .init(top: 13, leading: 26, bottom: 13, trailing: 26)
        button.tintColor = UIColor(red: 0.68, green: 0.24, blue: 0.15, alpha: 1)
        button.addTarget(self, action: #selector(unlock), for: .touchUpInside)
        let stack = UIStackView(arrangedSubviews: [icon, label, button])
        stack.axis = .vertical
        stack.alignment = .center
        stack.spacing = 20
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerYAnchor.constraint(equalTo: view.safeAreaLayoutGuide.centerYAnchor),
            stack.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            stack.widthAnchor.constraint(lessThanOrEqualTo: view.safeAreaLayoutGuide.widthAnchor, constant: -48)
        ])
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(deactivate), name: UIScene.willDeactivateNotification, object: scene)
        center.addObserver(self, selector: #selector(background), name: UIScene.didEnterBackgroundNotification, object: scene)
        center.addObserver(self, selector: #selector(resume), name: UIScene.didActivateNotification, object: scene)
        prepare()
    }

    private func prepare() {
        do {
            let local = try LocalFiles(context)
            enabled = try local.enabled()
            files = local
            locked = enabled
        } catch { files = nil; locked = true }
        resume()
    }

    @objc private func deactivate() {
        // The switcher can return directly to this scene without backgrounding.
        // The system authentication sheet also deactivates it during a check.
        let wasLocked = locked
        let prevExcluded = files?.excluded
        let prevProtected = files?.protectedFiles
        if check == nil { locked = enabled }
        try? files?.refreshProtection()
        conceal()
        if locked != wasLocked || files?.excluded != prevExcluded || files?.protectedFiles != prevProtected {
            context.changed("privacy.privacyStatus")
        }
    }

    private func conceal() {
        label.isHidden = true
        button.isHidden = true
        guard window.isHidden else { return }
        previous = window.windowScene?.keyWindow
        previous?.endEditing(true)
        hiddenWindows = window.windowScene?.windows.filter { $0 !== window && !$0.accessibilityElementsHidden } ?? []
        hiddenWindows.forEach { $0.accessibilityElementsHidden = true }
        window.makeKeyAndVisible()
        window.layoutIfNeeded()
    }

    @objc private func background() {
        let wasLocked = locked
        let prevExcluded = files?.excluded
        let prevProtected = files?.protectedFiles
        locked = enabled
        check?.invalidate()
        check = nil
        try? files?.refreshProtection()
        conceal()
        if locked != wasLocked || files?.excluded != prevExcluded || files?.protectedFiles != prevProtected {
            context.changed("privacy.privacyStatus")
        }
    }

    @objc private func resume() {
        guard active else { conceal(); return }
        guard locked else { hide(); return }
        conceal()
        label.text = files == nil ? "Unlock your device and try again." : (unlockError ?? "App locked")
        button.configuration?.title = files == nil ? "Try again" : "Unlock"
        label.isHidden = false
        button.isHidden = false
        UIAccessibility.post(notification: .screenChanged, argument: label)
    }

    private func hide() {
        guard !window.isHidden else { return }
        window.isHidden = true
        previous?.makeKey()
        hiddenWindows.forEach { $0.accessibilityElementsHidden = false }
        hiddenWindows.removeAll()
        UIAccessibility.post(notification: .screenChanged, argument: nil)
    }

    @objc private func unlock() {
        if files == nil {
            prepare()
            context.changed("privacy.privacyStatus")
            return
        }
        guard locked, check == nil else { return }
        unlockError = nil
        authenticate("Unlock Notice & Name") { [weak self] error in
            guard let self else { return }
            if let error {
                unlockError = error
                if active { resume() }
                return
            }
            locked = false
            if active { hide() }
            context.changed("privacy.privacyStatus")
        }
    }

    func change(_ on: Bool, reply: @escaping (String) -> Void) {
        guard !locked, let files, enabled != on else { return reply("App lock was not changed.") }
        authenticate(on ? "Turn on app lock" : "Turn off app lock") { [weak self] error in
            guard let self, error == nil, !locked else { return reply(error ?? "App lock was not changed.") }
            do {
                try files.setEnabled(on)
                enabled = on
                context.changed("privacy.privacyStatus")
                reply("")
            } catch { reply("Couldn’t save this change. Try again.") }
        }
    }

    private func authenticate(_ reason: String, completion: @escaping (String?) -> Void) {
        guard check == nil, active else { return completion("Return to the app and try again.") }
        let auth = LAContext()
        guard auth.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) else {
            return completion("Check your device passcode in Settings, then try again.")
        }
        check = auth
        let request = ObjectIdentifier(auth)
        auth.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { [weak self] success, _ in
            DispatchQueue.main.async {
                guard let self, self.check.map(ObjectIdentifier.init) == request else { return completion("Check interrupted. Try again.") }
                self.check = nil
                completion(success ? nil : "Couldn’t verify. Try again or use your device passcode.")
            }
        }
    }

    func stop() {
        NotificationCenter.default.removeObserver(self)
        check?.invalidate()
        check = nil
        hide()
    }
}
#endif
