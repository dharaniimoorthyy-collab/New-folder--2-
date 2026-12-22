import { RotateCcw, RotateCw, Layers, Compass } from 'lucide-react';

export function ControlPanel({
  rings,
  selectedRingId,
  compassBearingDeg,
  onSelectRing,
  onRotate,
  onRotateCompass,
}) {
  const activeRing = rings.find((r) => r.id === selectedRingId);

  return (
    <aside className="control-panel">
      <div className="panel-section">
        <div className="panel-heading">
          <Layers size={16} />
          <span>Planisphere Rings</span>
        </div>
        <div className="ring-list">
          {rings.map((ring) => (
            <button
              key={ring.id}
              type="button"
              className={`ring-item ${ring.id === selectedRingId ? 'is-selected' : ''}`}
              onClick={() => onSelectRing(ring.id)}
            >
              <span
                className="ring-dot"
                style={{ backgroundColor: ring.color }}
              />
              <span className="ring-name">{ring.label}</span>
              <span className="ring-angle">{ring.angleDeg}°</span>
            </button>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-heading">
          <span>Ring Controls</span>
        </div>
        <div className="rotate-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRotate(selectedRingId, -1)}
          >
            <RotateCcw size={16} />
            <span>-{activeRing?.stepDeg ?? 0}° CCW</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRotate(selectedRingId, 1)}
          >
            <RotateCw size={16} />
            <span>+{activeRing?.stepDeg ?? 0}° CW</span>
          </button>
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-heading">
          <Compass size={16} />
          <span>Compass ({compassBearingDeg}°)</span>
        </div>
        <div className="rotate-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRotateCompass(-15)}
          >
            <RotateCcw size={16} />
            <span>-15° CCW</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRotateCompass(15)}
          >
            <RotateCw size={16} />
            <span>+15° CW</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
