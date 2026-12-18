use exact_painted::package::{json, Context, Json, Package, Reply};

pub struct Privacy;

impl Package for Privacy {
    fn new(_: Context) -> Self { Privacy }
    fn later(&mut self, name: &str, _: &Json, _: Option<&Json>, reply: Reply) {
        match name {
            "privacyStatus" => reply.send(json!({
                "ready": true, "ios": false, "enabled": false, "locked": false, "excluded": false, "protectedFiles": false
            })),
            _ => reply.error("NotSupportedError", None),
        }
    }
}
