class_name LoadoutCode
## Players paste these codes into chat and import each other's loadouts.


static func encode(loadout: Dictionary) -> String:
	return Marshalls.utf8_to_base64(var_to_str(loadout))


## Safe for strangers' codes: str_to_var() does not create objects by default.
static func decode(code: String) -> Dictionary:
	var data: Variant = str_to_var(Marshalls.base64_to_utf8(code))
	return data if data is Dictionary else {}
