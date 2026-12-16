// Copyright (C) 2026 Hermann D. Schimpf <hschimpf@hds-solutions.net>

// This file is part of TopHat.

// TopHat is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

// TopHat is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU General Public License for more details.

// You should have received a copy of the GNU General Public License
// along with TopHat. If not, see <https://www.gnu.org/licenses/>.

import Clutter from 'gi://Clutter';
import St from 'gi://St';

import * as Config from 'resource:///org/gnome/shell/misc/config.js';

const GnomeMajorVer = parseInt(Config.PACKAGE_VERSION.split('.')[0]);

type BoxLayoutOrientationProperties = {
  orientation?: Clutter.Orientation;
  vertical?: boolean;
};

type PopupMenu = {
  open(animate: boolean): void;
  close(animate: boolean): void;
};

type PopupMenuWithParams = {
  open(params: { animate: boolean }): void;
  close(params: { animate: boolean }): void;
};

// St.BoxLayout gained orientation in GNOME 48; vertical was removed in 51.
export const boxLayoutOrientationProperty =
  typeof St.BoxLayout.prototype.set_orientation === 'function'
    ? 'orientation'
    : 'vertical';

export function boxLayoutOrientation(
  vertical: boolean
): BoxLayoutOrientationProperties {
  if (boxLayoutOrientationProperty === 'orientation') {
    return {
      orientation: vertical
        ? Clutter.Orientation.VERTICAL
        : Clutter.Orientation.HORIZONTAL,
    };
  }
  return { vertical };
}

export function isBoxLayoutVertical(box: St.BoxLayout): boolean {
  if (boxLayoutOrientationProperty === 'orientation') {
    return box.orientation === Clutter.Orientation.VERTICAL;
  }
  return box.vertical;
}

export function setBoxLayoutVertical(
  box: St.BoxLayout,
  vertical: boolean
): void {
  if (boxLayoutOrientationProperty === 'orientation') {
    box.orientation = vertical
      ? Clutter.Orientation.VERTICAL
      : Clutter.Orientation.HORIZONTAL;
  } else {
    box.vertical = vertical;
  }
}

// Popup menus switched from an animation argument to a parameters object in 51.
export function openPopupMenu(menu: PopupMenu, animate = true): void {
  if (GnomeMajorVer >= 51) {
    (menu as unknown as PopupMenuWithParams).open({ animate });
  } else {
    menu.open(animate);
  }
}

export function closePopupMenu(menu: PopupMenu, animate = true): void {
  if (GnomeMajorVer >= 51) {
    (menu as unknown as PopupMenuWithParams).close({ animate });
  } else {
    menu.close(animate);
  }
}
