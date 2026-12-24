extends Control

@onready var score_label: Label = $ScoreLabel


func _process(_delta: float) -> void:
	score_label.text = str(GameState.score)
