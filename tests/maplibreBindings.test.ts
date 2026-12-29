// The panel tests mock the map. Exercise the real bindings without requesting tiles.
import { expect, test } from 'vitest';

test('map bindings used by both modes load without a WebGL context', async () => {
    const bindings = await import('react-map-gl/maplibre');
    for (const component of [
        bindings.default, bindings.Layer, bindings.Marker, bindings.NavigationControl,
        bindings.Popup, bindings.ScaleControl, bindings.Source,
    ]) {
        expect(component).toBeDefined();
    }
});
