using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

// Player Settings > Scripting Define Symbols contains URP_COMPATIBILITY_MODE.
public class HeatHazePass : ScriptableRenderPass
{
    private readonly Material _material;
    private RTHandle _temp;

    public HeatHazePass(Material material, RTHandle temp)
    {
        _material = material;
        _temp = temp;
        renderPassEvent = RenderPassEvent.AfterRenderingTransparents;
    }

    public override void Execute(ScriptableRenderContext context, ref RenderingData renderingData)
    {
        var cmd = CommandBufferPool.Get("HeatHaze");
        RTHandle color = renderingData.cameraData.renderer.cameraColorTargetHandle;
        Blitter.BlitCameraTexture(cmd, color, _temp, _material, 0);
        Blitter.BlitCameraTexture(cmd, _temp, color);
        context.ExecuteCommandBuffer(cmd);
        CommandBufferPool.Release(cmd);
    }
}
