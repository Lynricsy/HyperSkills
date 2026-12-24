extends Node
## Autoload "RelicCatalog". Every relic is a .tres in res://relics/.

const DIR := "res://relics"

var relics: Dictionary[StringName, Resource] = {}


func _ready() -> void:
	for file in DirAccess.get_files_at(DIR):
		if file.ends_with(".tres"):
			relics[file.get_basename()] = load(DIR.path_join(file))
	print("relics: ", relics.size())
