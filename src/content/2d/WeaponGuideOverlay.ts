type Point = { x: number; y: number };


const red = "#ff6059";


export class WeaponGuideOverlay {
  readonly canvas = document.createElement("canvas");

  draw(width: number, height: number, threats: readonly Point[], player: Point) {
    const ctx = this.canvas.getContext("2d");
    if (!ctx || width <= 0 || height <= 0) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    if (this.canvas.width !== Math.round(width * scale) || this.canvas.height !== Math.round(height * scale)) {
      this.canvas.width = Math.round(width * scale);
      this.canvas.height = Math.round(height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineJoin = "round";

    for (const point of threats) {
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(Math.atan2(point.y - player.y, point.x - player.x));
      ctx.strokeStyle = red;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (const offset of [32, 37]) {
        ctx.moveTo(offset + 4, -5);
        ctx.lineTo(offset, 0);
        ctx.lineTo(offset + 4, 5);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

}

