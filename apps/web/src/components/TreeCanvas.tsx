import { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

interface Person {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string | null;
  father_id: number | null;
  mother_id: number | null;
  global_generation?: number | null;
  image_url?: string | null;
  verification_status?: string;
}

interface Node extends Person {
  children: Node[];
  x?: number;
  y?: number;
}

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

const layout = (node: Node, x: number, y: number, spacing: number) => {
  node.x = x;
  node.y = y;
  if (node.children.length > 0) {
    const childSpacing = spacing / Math.max(node.children.length, 1);
    const startX = x - (node.children.length - 1) * childSpacing / 2;
    node.children.forEach((child, i) => {
      layout(child, startX + i * childSpacing, y + 140, spacing * 0.85);
    });
  }
};

export default function TreeCanvas() {
  const [tree, setTree] = useState<Node | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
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

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragging) setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => { setDragging(false); };

  useEffect(() => {
    fetchTree();
  }, []);

  const fetchTree = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Supabase environment variables नहीं मिले। .env फाइल चेक करें।');
      }

      const supabase = createClient(supabaseUrl, supabaseAnonKey);

      const { data, error: dbError } = await supabase
        .from('public_people_view')
        .select('*')
        .order('global_generation', { ascending: true });

      if (dbError) throw dbError;
      if (!data || data.length === 0) throw new Error('कोई रिकॉर्ड नहीं मिला');

      const map = new Map<number, Node>();
      data.forEach(p => {
        map.set(p.id, { ...p, children: [] });
      });

      const roots: Node[] = [];
      data.forEach(p => {
        const node = map.get(p.id);
        if (!node) return;

        if (p.father_id && map.has(p.father_id)) {
          const father = map.get(p.father_id);
          father?.children.push(node);
        } else {
          roots.push(node);
        }
      });

      roots.sort((a, b) => (a.global_generation || 0) - (b.global_generation || 0));

      const root = roots[0];
      if (!root) throw new Error('No root ancestor was found.');
      layout(root, 0, 0, 500);
      setTree(root);
    } catch (err: any) {
      setError(err.message || 'ट्री लोड करने में त्रुटि');
    } finally {
      setLoading(false);
    }
  };

  const collectLinks = (node: Node, acc: { from: Node; to: Node }[] = []): { from: Node; to: Node }[] => {
    node.children.forEach(child => {
      acc.push({ from: node, to: child });
      collectLinks(child, acc);
    });
    return acc;
  };

  const collectNodes = (node: Node, acc: Node[] = []): Node[] => {
    acc.push(node);
    node.children.forEach(child => collectNodes(child, acc));
    return acc;
  };

  return (
    <div
      className="relative"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ touchAction: 'none' }}
    >
      <div className="absolute top-4 left-4 flex gap-2 z-10">
        <button
          onClick={() => setScale(s => Math.min(s * 1.2, 2))}
          className="btn-primary text-sm px-3"
        >
          +
        </button>
        <button
          onClick={() => setScale(s => Math.max(s * 0.8, 0.3))}
          className="btn-outline text-sm px-3"
        >
          −
        </button>
        <button
          onClick={() => {
            setScale(1);
            setOffset({ x: 0, y: 0 });
          }}
          className="btn-outline text-sm px-3"
        >
          Reset
        </button>
      </div>

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/90 z-20">
          ट्री लोड हो रहा है...
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 text-red-600 p-4 border border-red-200 rounded-lg z-20">
          {error}
        </div>
      )}

      {tree && (
        <svg
          ref={svgRef}
          viewBox="-400 -65 800 600"
          className="w-full h-[600px]"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          <defs>
            <marker id="arrowhead" markerWidth={10} markerHeight={7} refX={9} refY={3.5} orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#C89D54" />
            </marker>
          </defs>

          {collectLinks(tree).map(({ from, to }) => (
            <path
              key={`${from.id}-${to.id}`}
              d={
                from.x != null && from.y != null && to.x != null && to.y != null
                  ? `M${from.x},${from.y} C${from.x},${from.y + 60} ${to.x},${to.y - 60} ${to.x},${to.y}`
                  : 'M0,0 L0,0'
              }
              stroke="#C89D54"
              strokeWidth={2}
              fill="none"
            />
          ))}

          <g>
            {collectNodes(tree).map(n => (
              <g
                key={n.id}
                transform={
                  n.x != null && n.y != null ? `translate(${n.x}, ${n.y})` : 'translate(0,0)'
                }
              >
                <circle r={40} fill="white" stroke="#C89D54" strokeWidth={3} />
                <text
                  x={0}
                  y={-8}
                  textAnchor="middle"
                  className="font-serif text-sm font-medium text-olive-dark"
                >
                  {n.full_name}
                </text>
                {n.full_name_ur && (
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    className="font-urdu text-xs text-olive-mid"
                  >
                    {n.full_name_ur}
                  </text>
                )}
                <text
                  x={0}
                  y={26}
                  textAnchor="middle"
                  className="font-mono text-xs text-gold"
                >
                  Gen {n.global_generation ?? ''}
                </text>
              </g>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
}
