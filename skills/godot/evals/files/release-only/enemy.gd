extends CharacterBody2D

signal died(enemy: Node)

const SPEED := 90.0

var hp := 3


func _physics_process(_delta: float) -> void:
	velocity = Vector2.LEFT * SPEED
	move_and_slide()


func hit(amount: int) -> void:
	hp -= amount
	if hp <= 0:
		died.emit(self)
		free()
