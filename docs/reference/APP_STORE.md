# Notice & Name — App Store draft

Internal draft for the current Exact app, 18 December 2026. The previous
SwiftUI listing and its audio describe a paid unlock and 22 concepts.
Keep those materials in the project history. This build includes all 26
concepts and Yours without a purchase. Future pricing remains undecided.

## Listing

| Field | Draft |
| --- | --- |
| Name | Notice & Name |
| Subtitle | Notice what you like, name it. |
| Bundle ID | `com.noticeandname.app` |
| Keywords | pleasure,intimacy,vocabulary,desire,sexual education,body,partner,private,adult learning,words |

### Promotional text

Explore pleasure through drawings you can touch. Find words for a request or a boundary and practise saying them in private.

### Description

Notice & Name is a private place for adults to explore pleasure and put what they like into words.

Move a slider, change the pace or follow a drawing. The Atlas brings together 26 ideas about anatomy, arousal, desire, attention, touch and communication. Explore in any order or follow one of five guided paths.

Want to ask for something? Choose an opening, say what you’d like and invite a reply. Change the words until they sound like you. Keep a phrase in My language to rehearse later, or write a reflection in your Journal.

You don’t need an account. Your entries are stored on this device. You can turn on app lock in Yours. If you delete the app or lose your device, you may lose your entries.

## Screenshots to capture

Use the actual release build with fictional examples. Capture Pace on the
first visit, Asking with a complete request, the Atlas, a drawing
with its explanatory caption, and My language in rehearsal. Check the
captions separately with the clinical reviewer. Leave out the old unlock
screen and recorded preview.

## Review notes for the current build

No login or purchase is required. On first launch choose Go to Today,
then Build a request.
Choose one phrase in each of the three groups. Tap Make it mine, edit the
example and choose Keep in Yours. Open Yours → My language to rehearse or
remove it. Saving a request sends nothing. Share on a lesson opens the
system sharing options for the selected example.

Yours → Privacy includes optional device authentication, a confirmed plain-text Export my entries action when entries exist, and Erase everything.
Erasure leaves app lock enabled if it was on. Copies exported or shared earlier and
existing backups are outside the app’s control.

## Privacy and support drafts

- [Privacy notice](../release/privacy.html) and [support](../release/support.html)
  share [style.css](../release/style.css). Publish the three files together
  only after approval. Replace draft labels and check both public links.
- Support contact is Conor Brown, [cbrown564@gmail.com](mailto:cbrown564@gmail.com).
  Support email goes to an external inbox. The app has no support upload.
- Provisional App Privacy answer is “Data Not Collected” for the native app.
  Confirm against [Apple’s disclosure guidance](https://developer.apple.com/app-store/app-privacy-details/),
  the actual distribution build, its dependencies and any support or hosting
  changes. Review handling of voluntary support messages separately.
- The installed simulator bundle includes a Face ID purpose and a privacy
  manifest listing active keyboards, file timestamps, system boot time and
  user defaults. Review each declared reason against the signed archive.
  Manifest inspection alone cannot establish what leaves the device.
- In the age questionnaire disclose the adult sexual education subject,
  anatomical diagrams, interactive demonstrations and written examples.
  Check the resulting regional ratings before making the listing public.

## Before submission

- Complete the [clinical and physical device checks](../DESIGN.md#before-release).
- Inspect the signed build, privacy manifest and actual data flows before
  completing privacy disclosures. The app currently requests local file access
  and device authentication. It has no account, analytics or network grant.
- Conor to confirm live privacy and support URLs, listing
  copy, age rating, pricing and screenshots before distribution.
