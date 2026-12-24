extends CharacterBody2D
# Spawned by MultiplayerSpawner; the server names each avatar after the owning peer id.
# avatar.tscn has one MultiplayerSynchronizer child called Sync.

var health := 100
var score := 0


func _enter_tree() -> void:
	set_multiplayer_authority(name.to_int())
	var config := SceneReplicationConfig.new()
	for path: NodePath in [^".:position", ^".:health", ^".:score"]:
		config.add_property(path)
		config.property_set_replication_mode(path, SceneReplicationConfig.REPLICATION_MODE_ON_CHANGE)
	$Sync.replication_config = config


func _physics_process(_delta: float) -> void:
	if is_multiplayer_authority():
		velocity = Input.get_vector("left", "right", "up", "down") * 220.0
		move_and_slide()


# Called by the projectile code, which only runs on the server.
func server_apply_damage(amount: int, attacker: Node) -> void:
	health -= amount
	if health <= 0:
		attacker.score += 1
