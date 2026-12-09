use super::{parse_profile, profile_identifier};

fn arguments(values: &[&str]) -> Vec<String> {
    values.iter().map(|value| value.to_string()).collect()
}

#[test]
fn no_profile_argument_gives_no_profile() {
    assert_eq!(parse_profile(arguments(&["reverb"])), Ok(None));
}

#[test]
fn profile_argument_gives_profile_name() {
    assert_eq!(
        parse_profile(arguments(&["reverb", "--profile", "demo"])),
        Ok(Some("demo".to_string()))
    );
}

#[test]
fn profile_argument_without_value_is_an_error() {
    assert_eq!(
        parse_profile(arguments(&["reverb", "--profile"])),
        Err("--profile needs a profile name".to_string())
    );
}

#[test]
fn unsafe_profile_name_is_an_error() {
    assert_eq!(
        parse_profile(arguments(&["reverb", "--profile", "../x"])),
        Err(
            "Invalid profile name \"../x\". Use only letters, digits, hyphens, and underscores."
                .to_string()
        )
    );
}

#[test]
fn empty_profile_name_is_an_error() {
    assert_eq!(
        parse_profile(arguments(&["reverb", "--profile", ""])),
        Err(
            "Invalid profile name \"\". Use only letters, digits, hyphens, and underscores."
                .to_string()
        )
    );
}

#[test]
fn profile_identifier_appends_profile_name() {
    assert_eq!(
        profile_identifier("com.reverb.player", "demo"),
        "com.reverb.player.profile.demo"
    );
}
