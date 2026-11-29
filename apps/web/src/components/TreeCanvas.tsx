import { useState, useEffect, useRef } from 'react';

interface Node { id: string; name: string; name_ur?: string; generation: number; children: Node[]; x?: number; y?: number; }

const mockTree: Node = { id: '1', name: 'Imam Ali (ع)', name_ur: 'امام علی (ع)', generation: 1, children: [
  { id: '2', name: 'Imam Hasan (ع)', name_ur: 'امام حسن (ع)', generation: 2, children: [] },
  { id: '3', name: 'Imam Husain (ع)', name_ur: 'امام حسین (ع)', generation: 2, children: [
    { id: '4', name: 'Imam Zayn al-Abidin (ع)', name_ur: 'امام زین العابدین (ع)', generation: 3, children: [] },
  ]},
]};

export default function TreeCanvas() {
  const [tree, setTree] = useState<Node>(mockTree);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(s => Math.min(Math.max(s * delta, 0.3), 2));
  };

  const handleMouseDown = (e: React.MouseEvent) => { setDragging(true); setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y }); };
  const handleMouseMove = (e: React.MouseEvent) => { if (dragging) setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }); };
  const handleMouseUp = () => { setDragging(false); };

  const layout = (node: Node, x: number, y: number, level: number, spacing: number) => {
    node.x = x; node.y = y;
    if (node.children.length > 0) {
      const childSpacing = spacing / Math.max(node.children.length, 1);
      const startX = x - (node.children.length - 1) * childSpacing / 2;
      node.children.forEach((child, i) => layout(child, startX + i * childSpacing, y + 120, level + 1, childSpacing));
    }
  };

  useEffect(() => { layout(tree, 0, 0, 0, 400); }, [tree]);

  const drawLinks = (node: Node) => node.children.map(child => (
    <path key={child.id} d={`M${node.x},${node.y} C${node.x},${node.y + 60} ${child.x},${child.y - 60} ${child.x},${child.y}`} stroke="#C89D54" strokeWidth="2" fill="none" />
  ));

  return (
    <div class="relative" onWheel={handleWheel} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp} style={{ touchAction: 'none' }}>
      <div class="absolute top-4 left-4 flex gap-2 z-10">
        <button onClick={() => setScale(s => Math.min(s * 1.2, 2))} class="btn-primary text-sm px-3">+</button>
        <button onClick={() => setScale(s => Math.max(s * 0.8, 0.3))} class="btn-outline text-sm px-3">−</button>
        <button onClick={() => { setScale(1); setOffset({ x: 0, y: 0 }); }} class="btn-outline text-sm px-3">Reset</button>
      </div>
      <svg ref={svgRef} class="w-full h-[600px]" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`, transformOrigin: 'center center' }}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#C89D54" />
          </marker>
        </defs>
        <g>{drawLinks(tree)}</g>
        <g>
          {(() => { const nodes: Node[] = []; const collect = (n: Node) => { nodes.push(n); n.children.forEach(collect); }; collect(tree); return nodes.map(n => (
            <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
              <circle r="50" fill="white" stroke="#C89D54" strokeWidth="3" />
              <text x="0" y="-10" textAnchor="middle" class="font-serif text-sm font-medium text-olive-dark" style={{ maxWidth: '100px' }}>{n.name}</text>
              {n.name_ur && <text x="0" y="12" textAnchor="middle" class="font-urdu text-xs text-olive-mid" style={{ maxWidth: '100px' }}>{n.name_ur}</text>}
              <text x="0" y="32" textAnchor="middle" class="font-mono text-xs text-gold">Gen {n.generation}</text>
            </g>
          )); })()}
        </g>
      </svg>
    </div>
  );
}
