import browser from 'webextension-polyfill';

const INLINE_ICON_ARIA_LABEL = 'Toggle Strongbox credential picker';

/** Bundled circle padlock (see src/assets/icons/README.md). SVG scales cleanly at 16–24px. */
export const INLINE_FIELD_ICON_URL = 'assets/icons/app-icon-circle.svg';

export class InlineMiniFieldIcon {
  fieldElement: HTMLInputElement;
  iconElement: HTMLElement;

  isVisible = false;

  private onScrollOrResize: () => void;
  private onFieldFocus: () => void;
  private onFieldBlur: () => void;

  static readonly INLINE_ICON_SHADOW_CONTAINER_ID = 'strongbox-cs-inline-icon-shadow-container';

  static ensureShadow(): HTMLElement {
    let found = document.getElementById(InlineMiniFieldIcon.INLINE_ICON_SHADOW_CONTAINER_ID);
    if (!found) {
      found = document.createElement('div');
      found.id = InlineMiniFieldIcon.INLINE_ICON_SHADOW_CONTAINER_ID;
      document.body.append(found);
      found.attachShadow({ mode: 'open' });
    }
    return found;
  }

  static getShadowRoot(): ShadowRoot | null {
    return InlineMiniFieldIcon.ensureShadow().shadowRoot;
  }

  static isEventForStrongboxInlineUi(event: Event): boolean {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
    for (const node of path) {
      if (!(node instanceof HTMLElement)) {
        continue;
      }
      if (node.id === InlineMiniFieldIcon.INLINE_ICON_SHADOW_CONTAINER_ID) {
        return true;
      }
      if (node.tagName === 'COM-STRONGBOX-EXTENSION') {
        return true;
      }
    }
    const iconHost = document.getElementById(InlineMiniFieldIcon.INLINE_ICON_SHADOW_CONTAINER_ID);
    if (iconHost && event.target instanceof Node && iconHost.contains(event.target)) {
      return true;
    }
    const extensionHost = document.querySelector('com-strongbox-extension');
    if (extensionHost && event.target instanceof Node && extensionHost.contains(event.target)) {
      return true;
    }
    return false;
  }

  static detachExistingIcons(): void {
    const shadow = InlineMiniFieldIcon.getShadowRoot();
    shadow?.querySelectorAll('[data-strongbox-inline-icon]').forEach(node => node.remove());
  }

  static attachToField(field: HTMLInputElement, disconnected: boolean, clickHandler: () => void): InlineMiniFieldIcon {
    InlineMiniFieldIcon.detachExistingIcons();

    const icon = document.createElement('div');
    icon.setAttribute('data-strongbox-inline-icon', 'true');
    icon.setAttribute('role', 'button');
    icon.setAttribute('tabindex', '0');
    icon.setAttribute('aria-label', INLINE_ICON_ARIA_LABEL);
    icon.style.zIndex = '2147483640';
    icon.style.backgroundImage = 'url(' + browser.runtime.getURL(INLINE_FIELD_ICON_URL) + ')';
    icon.style.backgroundPosition = 'center';
    icon.style.filter = disconnected ? 'saturate(0%)' : '';
    icon.style.backgroundSize = 'contain';
    icon.style.backgroundRepeat = 'no-repeat';
    icon.style.position = 'fixed';
    icon.style.cursor = 'pointer';

    InlineMiniFieldIcon.getShadowRoot()?.append(icon);

    const miniIcon = new InlineMiniFieldIcon();
    miniIcon.fieldElement = field;
    miniIcon.iconElement = icon;

    miniIcon.bindIconPosition();
    miniIcon.bindVisibilityToFocus();
    miniIcon.bindScrollAndResizeSync();

    const activate = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      clickHandler();
    };

    icon.addEventListener('mousedown', event => {
      event.preventDefault();
    });
    icon.addEventListener('click', activate);
    icon.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        clickHandler();
      }
    });

    return miniIcon;
  }

  setDisconnected(disconnected: boolean): void {
    this.iconElement.style.filter = disconnected ? 'saturate(0%)' : '';
  }

  detach(): void {
    this.removeListeners();
    this.iconElement.remove();
    this.isVisible = false;
  }

  private removeListeners(): void {
    window.removeEventListener('scroll', this.onScrollOrResize, true);
    window.removeEventListener('resize', this.onScrollOrResize);
    this.fieldElement.removeEventListener('focus', this.onFieldFocus);
    this.fieldElement.removeEventListener('blur', this.onFieldBlur);
  }

  show(show = true): void {
    if (show === this.isVisible) {
      return;
    }

    if (!show) {
      this.iconElement.style.display = 'none';
      this.isVisible = false;
    } else {
      this.bindIconPosition();
      this.iconElement.style.removeProperty('display');
      this.isVisible = true;
    }
  }

  private bindVisibilityToFocus(): void {
    this.onFieldFocus = () => {
      void this.show(true);
    };
    this.onFieldBlur = () => {
      void this.show(false);
    };

    this.fieldElement.addEventListener('focus', this.onFieldFocus);
    this.fieldElement.addEventListener('blur', this.onFieldBlur);

    const isDomFocused = document.activeElement === this.fieldElement;
    void this.show(isDomFocused);
  }

  private bindScrollAndResizeSync(): void {
    this.onScrollOrResize = () => {
      if (this.isVisible) {
        this.bindIconPosition();
      }
    };
    window.addEventListener('scroll', this.onScrollOrResize, true);
    window.addEventListener('resize', this.onScrollOrResize);
  }

  bindIconPosition(): void {
    const size = this.fieldElement.offsetHeight > 28 ? 24 : 16;
    this.iconElement.style.width = InlineMiniFieldIcon.pixelsCssString(size);
    this.iconElement.style.height = InlineMiniFieldIcon.pixelsCssString(size);

    const rect = this.fieldElement.getBoundingClientRect();
    const offset = InlineMiniFieldIcon.calculateIconOffset(this.fieldElement, size);

    this.iconElement.style.top = InlineMiniFieldIcon.pixelsCssString(rect.top + offset);
    this.iconElement.style.left = InlineMiniFieldIcon.pixelsCssString(rect.right - size - offset);
  }

  static calculateIconOffset(field: HTMLElement, size: number): number {
    const middle = field.offsetHeight / 2;
    const offset = middle - size / 2;
    return offset < 0 ? 0 : offset;
  }

  static pixelsCssString(value: number): string {
    return String(value) + 'px';
  }
}