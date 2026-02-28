import { Container, Sprite } from 'pixi.js';
import gsap from 'gsap';
import type { SpriteData } from '../sprites/SpriteData';
import { createTextureFromSprite, clearCachedTexture, type SpriteInput, isSpriteData } from '../sprites/SpriteAtlas';

/** Options for positioning and displaying a named item. */
export interface ItemOptions {
  scale?: number;                        // default 3
  anchor?: { x: number; y: number };     // default (0.5, 1)
  alpha?: number;                        // default 1 (items fade in by default)
}

/** Internal bookkeeping for each named item. */
interface ItemEntry {
  sprite: Sprite;
  tweens: gsap.core.Tween[];
  timelines: gsap.core.Timeline[];
}

/** Name used for legacy single-tool API. */
const LEGACY_NAME = '__legacy__';

/** Scene width in pixels (the standard scene dimension). */
const SCENE_WIDTH = 400;

/**
 * Manages animated tool sprites (bottles, muddlers, shakers, grinders,
 * kettles, steam wands, milk jugs, etc.) that appear during drink-making
 * actions.
 *
 * Supports multiple simultaneously-visible named items, each with
 * independent animations.  The original single-tool API is preserved
 * as a backward-compatible wrapper over the multi-item system.
 */
export class ToolScene {
  private layer: Container | null = null;
  private items = new Map<string, ItemEntry>();

  // -----------------------------------------------------------------
  //  Lifecycle
  // -----------------------------------------------------------------

  /**
   * Initialize the tool scene.
   * @param layer - The Container to draw into (the "tool" layer).
   */
  init(layer: Container): void {
    this.layer = layer;
  }

  /**
   * Per-frame update (reserved for future use).
   */
  update(_dt: number): void {
    // GSAP handles its own updates via requestAnimationFrame.
    // This hook is available for manual animation overrides.
  }

  // -----------------------------------------------------------------
  //  Multi-item API
  // -----------------------------------------------------------------

  /**
   * Display a named item at the given position.  If an item with the
   * same name already exists it is removed first.
   * Accepts either inline SpriteData or a pre-loaded Texture.
   */
  showItem(
    name: string,
    input: SpriteInput,
    x: number,
    y: number,
    options?: ItemOptions,
  ): void {
    // Remove any existing item with the same name.
    if (this.items.has(name)) {
      this.hideItem(name);
    }

    if (!this.layer) return;

    const scale  = options?.scale  ?? 3;
    const anchor = options?.anchor ?? { x: 0.5, y: 1 };
    const alpha  = options?.alpha  ?? 1;

    let texture;
    if (isSpriteData(input)) {
      const textureKey = `tool-${name}`;
      // Clear any stale cached texture so new sprite data takes effect.
      clearCachedTexture(textureKey);
      texture = createTextureFromSprite(textureKey, input);
    } else {
      texture = input;
    }

    const sprite = new Sprite(texture);
    sprite.anchor.set(anchor.x, anchor.y);
    sprite.x = x;
    sprite.y = y;
    sprite.scale.set(scale, scale);
    sprite.alpha = 0;

    this.layer.addChild(sprite);

    const entry: ItemEntry = { sprite, tweens: [], timelines: [] };
    this.items.set(name, entry);

    // Fade in to target alpha.
    const fadeIn = gsap.to(sprite, { alpha, duration: 0.2 });
    entry.tweens.push(fadeIn);
  }

  /**
   * Hide and remove a named item, killing all of its animations.
   */
  hideItem(name: string): void {
    const entry = this.items.get(name);
    if (!entry) return;

    this.killItemAnimations(name);

    if (this.layer) {
      this.layer.removeChild(entry.sprite);
    }
    entry.sprite.destroy();

    // Clean up cached texture so the key can be reused with new data.
    clearCachedTexture(`tool-${name}`);

    this.items.delete(name);
  }

  /**
   * Hide and remove ALL items at once.
   */
  hideAllItems(): void {
    // Iterate over a snapshot of keys because hideItem mutates the map.
    for (const name of [...this.items.keys()]) {
      this.hideItem(name);
    }
  }

  /**
   * Retrieve the Sprite for a named item so that external code can
   * inspect or manipulate it directly.
   */
  getItem(name: string): Sprite | null {
    return this.items.get(name)?.sprite ?? null;
  }

  /**
   * Run one of the standard animations on a named item.
   */
  animateItem(
    name: string,
    animation: 'pour' | 'muddle' | 'stir' | 'shake',
  ): void {
    const entry = this.items.get(name);
    if (!entry) return;

    this.killItemAnimations(name);

    switch (animation) {
      case 'pour':
        this.animatePourOnEntry(entry);
        break;
      case 'muddle':
        this.animateMuddleOnEntry(entry);
        break;
      case 'stir':
        this.animateStirOnEntry(entry);
        break;
      case 'shake':
        this.animateShakeOnEntry(entry);
        break;
    }
  }

  // -----------------------------------------------------------------
  //  New animation methods (return gsap.core.Timeline)
  // -----------------------------------------------------------------

  /**
   * Bottle slides in from the right side of the scene, tilts to pour.
   */
  animateBottleEntry(
    name: string,
    targetX: number,
    targetY: number,
  ): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(name);
    if (!entry) return tl;

    const sprite = entry.sprite;

    // Start off-screen right, upright.
    sprite.x = SCENE_WIDTH + 40;
    sprite.y = targetY;
    sprite.rotation = 0;

    tl.to(sprite, {
      x: targetX,
      duration: 0.4,
      ease: 'power2.out',
    }).to(sprite, {
      rotation: -0.6,
      duration: 0.3,
      ease: 'power2.inOut',
    });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Bottle straightens up and slides out to the right.
   */
  animateBottleExit(name: string): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(name);
    if (!entry) return tl;

    const sprite = entry.sprite;

    tl.to(sprite, {
      rotation: 0,
      duration: 0.25,
      ease: 'power2.inOut',
    }).to(sprite, {
      x: SCENE_WIDTH + 40,
      duration: 0.35,
      ease: 'power2.in',
    });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Shaker assembly: moves item upward into the shaker position.
   */
  animateShakerAssembly(shakerName: string): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(shakerName);
    if (!entry) return tl;

    const sprite = entry.sprite;
    const startY = sprite.y;

    tl.to(sprite, {
      y: startY - 30,
      duration: 0.3,
      ease: 'power2.out',
    }).to(sprite, {
      y: startY - 25,
      duration: 0.15,
      ease: 'bounce.out',
    });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Shaker opens: cap lifts off, body tilts back to strain.
   */
  animateShakerOpen(shakerName: string): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(shakerName);
    if (!entry) return tl;

    const sprite = entry.sprite;
    const startY = sprite.y;

    tl.to(sprite, {
      y: startY - 10,
      rotation: -0.15,
      duration: 0.2,
      ease: 'power2.out',
    }).to(sprite, {
      rotation: -0.5,
      duration: 0.3,
      ease: 'power2.inOut',
    });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Grinder: slight shake/vibration effect.
   */
  animateGrind(name: string): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1 });
    const entry = this.items.get(name);
    if (!entry) return tl;

    const sprite = entry.sprite;
    const cx = sprite.x;

    tl.to(sprite, {
      x: cx - 1.5,
      rotation: 0.02,
      duration: 0.04,
      ease: 'none',
    })
      .to(sprite, {
        x: cx + 1.5,
        rotation: -0.02,
        duration: 0.04,
        ease: 'none',
      })
      .to(sprite, {
        x: cx,
        rotation: 0,
        duration: 0.04,
        ease: 'none',
      });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Kettle: tilts with a controlled pour motion.
   */
  animateKettlePour(name: string): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(name);
    if (!entry) return tl;

    const sprite = entry.sprite;

    tl.to(sprite, {
      rotation: -0.7,
      duration: 0.5,
      ease: 'power2.inOut',
    });

    entry.timelines.push(tl);
    return tl;
  }

  /**
   * Steam milk: jug shakes while the steam wand is active.
   */
  animateSteamMilk(
    jugName: string,
    wandName: string,
  ): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1 });
    const jugEntry = this.items.get(jugName);
    const wandEntry = this.items.get(wandName);
    if (!jugEntry) return tl;

    const jug = jugEntry.sprite;
    const jugStartY = jug.y;

    // Jug vibrates up-down while steaming.
    tl.to(jug, {
      y: jugStartY - 2,
      rotation: 0.03,
      duration: 0.06,
      ease: 'none',
    })
      .to(jug, {
        y: jugStartY + 2,
        rotation: -0.03,
        duration: 0.06,
        ease: 'none',
      })
      .to(jug, {
        y: jugStartY,
        rotation: 0,
        duration: 0.06,
        ease: 'none',
      });

    jugEntry.timelines.push(tl);

    // If the wand sprite exists, give it a subtle vibration too.
    if (wandEntry) {
      const wand = wandEntry.sprite;
      const wandStartX = wand.x;
      const wandTl = gsap.timeline({ repeat: -1 });

      wandTl
        .to(wand, {
          x: wandStartX - 1,
          duration: 0.05,
          ease: 'none',
        })
        .to(wand, {
          x: wandStartX + 1,
          duration: 0.05,
          ease: 'none',
        })
        .to(wand, {
          x: wandStartX,
          duration: 0.05,
          ease: 'none',
        });

      wandEntry.timelines.push(wandTl);
    }

    return tl;
  }

  /**
   * Latte art: milk jug tilts gently for a controlled pour.
   */
  animateLatteArt(jugName: string): gsap.core.Timeline {
    const tl = gsap.timeline();
    const entry = this.items.get(jugName);
    if (!entry) return tl;

    const sprite = entry.sprite;

    tl.to(sprite, {
      rotation: -0.45,
      duration: 0.4,
      ease: 'power2.inOut',
    }).to(sprite, {
      rotation: -0.5,
      x: sprite.x + 3,
      duration: 0.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 3,
    });

    entry.timelines.push(tl);
    return tl;
  }

  // -----------------------------------------------------------------
  //  Backward-compatible single-tool API
  // -----------------------------------------------------------------

  /**
   * Display a tool sprite at the given position (legacy single-tool API).
   * Delegates to showItem with the legacy name.
   */
  showTool(spriteData: SpriteInput, x: number, y: number): void {
    this.showItem(LEGACY_NAME, spriteData, x, y);
  }

  /**
   * Hide and remove the current tool sprite (legacy single-tool API).
   */
  hideTool(): void {
    this.hideItem(LEGACY_NAME);
  }

  /**
   * Animate the tool tilting to pour liquid (legacy API).
   */
  animatePour(): void {
    this.animateItem(LEGACY_NAME, 'pour');
  }

  /**
   * Animate the tool in a muddling motion (legacy API).
   */
  animateMuddle(): void {
    this.animateItem(LEGACY_NAME, 'muddle');
  }

  /**
   * Animate a circular stirring motion (legacy API).
   */
  animateStir(): void {
    this.animateItem(LEGACY_NAME, 'stir');
  }

  /**
   * Animate an up-down shaking motion (legacy API).
   */
  animateShake(): void {
    this.animateItem(LEGACY_NAME, 'shake');
  }

  // -----------------------------------------------------------------
  //  Internal: kill animations for a specific item
  // -----------------------------------------------------------------

  /**
   * Kill all tweens and timelines associated with a named item.
   */
  private killItemAnimations(name: string): void {
    const entry = this.items.get(name);
    if (!entry) return;

    for (const tween of entry.tweens) {
      tween.kill();
    }
    entry.tweens.length = 0;

    for (const timeline of entry.timelines) {
      timeline.kill();
    }
    entry.timelines.length = 0;
  }

  // -----------------------------------------------------------------
  //  Internal: standard animation implementations
  // -----------------------------------------------------------------

  /**
   * Pour: tilt back and forth.
   */
  private animatePourOnEntry(entry: ItemEntry): void {
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(entry.sprite, {
      rotation: -0.6,
      duration: 0.5,
      ease: 'power2.inOut',
    }).to(entry.sprite, {
      rotation: 0,
      duration: 0.5,
      ease: 'power2.inOut',
    });
    entry.timelines.push(tl);
  }

  /**
   * Muddle: up-down pumping motion.
   */
  private animateMuddleOnEntry(entry: ItemEntry): void {
    const startY = entry.sprite.y;
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(entry.sprite, {
      y: startY + 8,
      duration: 0.15,
      ease: 'power2.in',
    }).to(entry.sprite, {
      y: startY,
      duration: 0.15,
      ease: 'power2.out',
    });
    entry.timelines.push(tl);
  }

  /**
   * Stir: circular motion using an onUpdate callback.
   */
  private animateStirOnEntry(entry: ItemEntry): void {
    const cx = entry.sprite.x;
    const cy = entry.sprite.y;
    const radius = 6;
    let angle = 0;

    const tween = gsap.to({}, {
      duration: 1,
      repeat: -1,
      ease: 'none',
      onUpdate: () => {
        angle += 0.08;
        entry.sprite.x = cx + Math.cos(angle) * radius;
        entry.sprite.y = cy + Math.sin(angle) * radius;
      },
    });
    entry.tweens.push(tween);
  }

  /**
   * Shake: vigorous up-down with slight rotation.
   */
  private animateShakeOnEntry(entry: ItemEntry): void {
    const startY = entry.sprite.y;
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(entry.sprite, {
      y: startY - 15,
      rotation: 0.1,
      duration: 0.1,
      ease: 'power3.in',
    })
      .to(entry.sprite, {
        y: startY + 5,
        rotation: -0.1,
        duration: 0.1,
        ease: 'power3.out',
      })
      .to(entry.sprite, {
        y: startY,
        rotation: 0,
        duration: 0.1,
        ease: 'power2.inOut',
      });
    entry.timelines.push(tl);
  }
}
