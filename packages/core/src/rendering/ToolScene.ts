import { Container, Sprite } from 'pixi.js';
import gsap from 'gsap';
import type { SpriteData } from '../sprites/SpriteData';
import { createTextureFromSprite } from '../sprites/SpriteAtlas';

/**
 * Manages animated tool sprites (bottles, muddlers, shakers, etc.)
 * that appear during cocktail-making actions.
 */
export class ToolScene {
  private layer: Container | null = null;
  private toolSprite: Sprite | null = null;
  private activeTween: gsap.core.Tween | null = null;
  private activeTimeline: gsap.core.Timeline | null = null;

  /**
   * Initialize the tool scene.
   * @param layer - The Container to draw into (the "tool" layer).
   */
  init(layer: Container): void {
    this.layer = layer;
  }

  /**
   * Display a tool sprite at the given position.
   */
  showTool(spriteData: SpriteData, x: number, y: number): void {
    this.hideTool();

    if (!this.layer) return;

    const texture = createTextureFromSprite('tool-current', spriteData);
    this.toolSprite = new Sprite(texture);
    this.toolSprite.anchor.set(0.5, 1);
    this.toolSprite.x = x;
    this.toolSprite.y = y;
    this.toolSprite.scale.set(3, 3);
    this.toolSprite.alpha = 0;

    this.layer.addChild(this.toolSprite);

    // Fade in
    gsap.to(this.toolSprite, { alpha: 1, duration: 0.2 });
  }

  /**
   * Hide and remove the current tool sprite.
   */
  hideTool(): void {
    this.killAnimations();
    if (this.toolSprite && this.layer) {
      this.layer.removeChild(this.toolSprite);
      this.toolSprite.destroy();
      this.toolSprite = null;
    }
  }

  /**
   * Animate the tool tilting to pour liquid.
   */
  animatePour(): void {
    if (!this.toolSprite) return;
    this.killAnimations();

    this.activeTimeline = gsap.timeline({ repeat: -1 });
    this.activeTimeline
      .to(this.toolSprite, {
        rotation: -0.6,
        duration: 0.5,
        ease: 'power2.inOut',
      })
      .to(this.toolSprite, {
        rotation: 0,
        duration: 0.5,
        ease: 'power2.inOut',
      });
  }

  /**
   * Animate the tool in a muddling motion (up-down).
   */
  animateMuddle(): void {
    if (!this.toolSprite) return;
    this.killAnimations();

    const startY = this.toolSprite.y;
    this.activeTimeline = gsap.timeline({ repeat: -1 });
    this.activeTimeline
      .to(this.toolSprite, {
        y: startY + 8,
        duration: 0.15,
        ease: 'power2.in',
      })
      .to(this.toolSprite, {
        y: startY,
        duration: 0.15,
        ease: 'power2.out',
      });
  }

  /**
   * Animate a circular stirring motion.
   */
  animateStir(): void {
    if (!this.toolSprite) return;
    this.killAnimations();

    const cx = this.toolSprite.x;
    const cy = this.toolSprite.y;
    const radius = 6;
    let angle = 0;

    this.activeTween = gsap.to({}, {
      duration: 1,
      repeat: -1,
      ease: 'none',
      onUpdate: () => {
        if (!this.toolSprite) return;
        angle += 0.08;
        this.toolSprite.x = cx + Math.cos(angle) * radius;
        this.toolSprite.y = cy + Math.sin(angle) * radius;
      },
    });
  }

  /**
   * Animate an up-down shaking motion.
   */
  animateShake(): void {
    if (!this.toolSprite) return;
    this.killAnimations();

    const startY = this.toolSprite.y;
    this.activeTimeline = gsap.timeline({ repeat: -1 });
    this.activeTimeline
      .to(this.toolSprite, {
        y: startY - 15,
        rotation: 0.1,
        duration: 0.1,
        ease: 'power3.in',
      })
      .to(this.toolSprite, {
        y: startY + 5,
        rotation: -0.1,
        duration: 0.1,
        ease: 'power3.out',
      })
      .to(this.toolSprite, {
        y: startY,
        rotation: 0,
        duration: 0.1,
        ease: 'power2.inOut',
      });
  }

  /**
   * Per-frame update (reserved for future use).
   */
  update(_dt: number): void {
    // GSAP handles its own updates via requestAnimationFrame.
    // This hook is available for manual animation overrides.
  }

  private killAnimations(): void {
    if (this.activeTween) {
      this.activeTween.kill();
      this.activeTween = null;
    }
    if (this.activeTimeline) {
      this.activeTimeline.kill();
      this.activeTimeline = null;
    }
  }
}
