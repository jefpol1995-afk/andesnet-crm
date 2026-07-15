import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Users, Package, Truck, ShoppingCart, FileBarChart,
  Search, Wifi, WifiOff, SignalMedium, Plus, X, Radio, ChevronRight,
  ArrowUpRight, ArrowDownRight, Router, Cable
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid
} from "recharts";

// ---------- Design tokens ----------
const T = {
  ink: "#0B0E14",
  surface: "#12161F",
  surfaceAlt: "#171D28",
  border: "#232B38",
  text: "#E7ECF3",
  muted: "#7C8798",
  teal: "#21E6C1",
  amber: "#FFB020",
  red: "#FF5C5C",
};

const mono = { fontFamily: "'JetBrains Mono', monospace" };
const sans = { fontFamily: "'Inter', sans-serif" };

// ---------- Fictitious data ----------
const CLIENTES = [
  { id: 1, nombre: "Marcelo Andrade Puma", cedula: "1710223456", telefono: "0991223344", email: "m.andrade@correo.ec", direccion: "Av. 12 de Octubre, La Merced", plan: "Fibra 100MB", estado: "activo" },
  { id: 2, nombre: "Daniela Vaca Sánchez", cedula: "1712897733", telefono: "0987651234", email: "d.vaca@correo.ec", direccion: "Barrio San Antonio, Cumbayá", plan: "Fibra 50MB", estado: "activo" },
  { id: 3, nombre: "Eduardo Jaramillo Mera", cedula: "1703456712", telefono: "0996541230", email: "e.jaramillo@correo.ec", direccion: "Calle Corto, La Merced", plan: "Fibra 200MB", estado: "moroso" },
  { id: 4, nombre: "Gonzalo Idrovo Llanos", cedula: "1709988112", telefono: "0965211987", email: "g.idrovo@correo.ec", direccion: "Vía Machachi, Km 4", plan: "Fibra 50MB", estado: "activo" },
  { id: 5, nombre: "Josselyn Ordóñez Chiriap", cedula: "1401882231", telefono: "0987001122", email: "j.ordonez@correo.ec", direccion: "Ciudadela Amazonas", plan: "Fibra 100MB", estado: "nuevo" },
  { id: 6, nombre: "Ana Lucía Rodríguez", cedula: "1717654321", telefono: "0978344556", email: "a.rodriguez@correo.ec", direccion: "Tumbaco Centro", plan: "Fibra 200MB", estado: "activo" },
  { id: 7, nombre: "Braden Chirap Santiak", cedula: "1401398821", telefono: "0997407347", email: "b.chirap@correo.ec", direccion: "Terminal Terrestre, Loja", plan: "Fibra 50MB", estado: "moroso" },
  { id: 8, nombre: "Michelle Sánchez Toro", cedula: "1400977123", telefono: "0997333505", email: "m.sanchez@correo.ec", direccion: "San Antonio, cancha sintética", plan: "Fibra 100MB", estado: "activo" },
];

const PRODUCTOS = [
  { id: 1, nombre: "Router AC1200 Dual Band", categoria: "Equipos", stock: 24, precio: 45.0, icon: Router },
  { id: 2, nombre: "Antena PtP 5GHz 23dBi", categoria: "Enlaces", stock: 6, precio: 128.5, icon: Radio },
  { id: 3, nombre: "Cable UTP Cat6 (caja 305m)", categoria: "Cableado", stock: 3, precio: 89.0, icon: Cable },
  { id: 4, nombre: "ONU GPON Monomodo", categoria: "Equipos", stock: 15, precio: 32.0, icon: Router },
  { id: 5, nombre: "Switch 8 puertos Gigabit", categoria: "Equipos", stock: 11, precio: 22.75, icon: Router },
  { id: 6, nombre: "Conector SC/APC (pack 20)", categoria: "Cableado", stock: 40, precio: 9.9, icon: Cable },
];

const PROVEEDORES = [
  { id: 1, nombre: "Andina Networks Cía. Ltda.", rubro: "Equipos de red", contacto: "ventas@andinanet.ec", ciudad: "Quito" },
  { id: 2, nombre: "Ferretería El Cisne", rubro: "Insumos eléctricos", contacto: "elcisne.ferro@correo.ec", ciudad: "La Merced" },
  { id: 3, nombre: "Fibra Óptica del Sur", rubro: "Cableado y enlaces", contacto: "contacto@fosur.ec", ciudad: "Cuenca" },
  { id: 4, nombre: "TecnoImport Ecuador", rubro: "Importación equipos", contacto: "info@tecnoimport.ec", ciudad: "Guayaquil" },
];

const VENTAS = [
  { id: 1, fecha: "2026-07-02", cliente: "Marcelo Andrade Puma", detalle: "Instalación Fibra 100MB", monto: 65.0, metodo: "Transferencia" },
  { id: 2, fecha: "2026-07-05", cliente: "Ana Lucía Rodríguez", detalle: "Router AC1200", monto: 45.0, metodo: "Efectivo" },
  { id: 3, fecha: "2026-07-08", cliente: "Daniela Vaca Sánchez", detalle: "Mensualidad Fibra 50MB", monto: 22.0, metodo: "Transferencia" },
  { id: 4, fecha: "2026-07-10", cliente: "Michelle Sánchez Toro", detalle: "Mensualidad Fibra 100MB", monto: 30.0, metodo: "Tarjeta" },
  { id: 5, fecha: "2026-07-12", cliente: "Gonzalo Idrovo Llanos", detalle: "Cambio de ONU", monto: 32.0, metodo: "Efectivo" },
  { id: 6, fecha: "2026-07-14", cliente: "Josselyn Ordóñez Chiriap", detalle: "Instalación Fibra 100MB", monto: 65.0, metodo: "Transferencia" },
];

const VENTAS_MENSUALES = [
  { mes: "Feb", ingresos: 1180 },
  { mes: "Mar", ingresos: 1340 },
  { mes: "Abr", ingresos: 1275 },
  { mes: "May", ingresos: 1510 },
  { mes: "Jun", ingresos: 1690 },
  { mes: "Jul", ingresos: 1420 },
];

const TOP_PRODUCTOS = [
  { nombre: "ONU GPON", unidades: 18 },
  { nombre: "Router AC1200", unidades: 14 },
  { nombre: "Switch 8p", unidades: 9 },
  { nombre: "Antena PtP", unidades: 5 },
];

const NAV = [
  { key: "dashboard", label: "Panel", icon: LayoutDashboard },
  { key: "clientes", label: "Clientes", icon: Users },
  { key: "productos", label: "Productos", icon: Package },
  { key: "proveedores", label: "Proveedores", icon: Truck },
  { key: "ventas", label: "Ventas", icon: ShoppingCart },
  { key: "reportes", label: "Reportes", icon: FileBarChart },
];

// ---------- Small building blocks ----------
function EstadoBadge({ estado }) {
  const map = {
    activo: { color: T.teal, label: "Activo", Icon: Wifi },
    moroso: { color: T.red, label: "Moroso", Icon: WifiOff },
    nuevo: { color: T.amber, label: "Nuevo", Icon: SignalMedium },
  };
  const { color, label, Icon } = map[estado];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs"
      style={{ color, backgroundColor: color + "1A", border: `1px solid ${color}40`, ...mono }}
    >
      <Icon size={12} />
      {label}
    </span>
  );
}

function KpiCard({ label, value, delta, positive, sub }) {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-2"
      style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}
    >
      <span className="text-xs uppercase tracking-wider" style={{ color: T.muted, ...sans }}>{label}</span>
      <span className="text-2xl" style={{ color: T.text, ...mono }}>{value}</span>
      <div className="flex items-center gap-1 text-xs" style={{ color: positive ? T.teal : T.red, ...mono }}>
        {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        {delta} <span style={{ color: T.muted }}>{sub}</span>
      </div>
    </div>
  );
}

function SignalBars() {
  const heights = [6, 14, 9, 18, 11, 16, 7, 13];
  return (
    <div className="flex items-end gap-[3px] h-5">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-sm animate-pulse"
          style={{
            height: h,
            backgroundColor: T.teal,
            opacity: 0.4 + (i % 3) * 0.2,
            animationDuration: `${1.2 + (i % 4) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg" style={{ color: T.text, ...mono }}>{children}</h2>
      {action}
    </div>
  );
}

function Table({ columns, children }) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${T.border}` }}>
      <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: T.surfaceAlt }}>
            {columns.map((c) => (
              <th
                key={c}
                className="text-left px-4 py-3 text-xs uppercase tracking-wider font-normal"
                style={{ color: T.muted, ...sans }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

// ---------- Modal: Nuevo Cliente ----------
function ModalNuevoCliente({ onClose, onSave }) {
  const [form, setForm] = useState({ nombre: "", cedula: "", telefono: "", email: "", direccion: "", plan: "Fibra 50MB" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ backgroundColor: "#00000090" }}>
      <div className="w-full max-w-md rounded-xl p-6" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base" style={{ color: T.text, ...mono }}>Nuevo cliente</h3>
          <button onClick={onClose} style={{ color: T.muted }}><X size={18} /></button>
        </div>
        <div className="flex flex-col gap-3">
          {[
            ["nombre", "Nombre completo"],
            ["cedula", "Cédula"],
            ["telefono", "Teléfono"],
            ["email", "Correo"],
            ["direccion", "Dirección"],
          ].map(([k, label]) => (
            <div key={k} className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: T.muted, ...sans }}>{label}</label>
              <input
                value={form[k]}
                onChange={set(k)}
                className="rounded-lg px-3 py-2 text-sm outline-none"
                style={{ backgroundColor: T.ink, border: `1px solid ${T.border}`, color: T.text, ...sans }}
              />
            </div>
          ))}
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: T.muted, ...sans }}>Plan</label>
            <select
              value={form.plan}
              onChange={set("plan")}
              className="rounded-lg px-3 py-2 text-sm outline-none"
              style={{ backgroundColor: T.ink, border: `1px solid ${T.border}`, color: T.text, ...sans }}
            >
              <option>Fibra 50MB</option>
              <option>Fibra 100MB</option>
              <option>Fibra 200MB</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => form.nombre && onSave(form)}
            className="flex-1 rounded-lg py-2 text-sm font-medium"
            style={{ backgroundColor: T.teal, color: T.ink, ...sans }}
          >
            Guardar cliente
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-lg py-2 text-sm"
            style={{ border: `1px solid ${T.border}`, color: T.muted, ...sans }}
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Main App ----------
export default function ANDESNET() {
  const [tab, setTab] = useState("dashboard");
  const [query, setQuery] = useState("");
  const [clientes, setClientes] = useState(CLIENTES);
  const [showModal, setShowModal] = useState(false);

  const clientesFiltrados = useMemo(
    () => clientes.filter((c) => c.nombre.toLowerCase().includes(query.toLowerCase())),
    [clientes, query]
  );

  const activos = clientes.filter((c) => c.estado === "activo").length;
  const morosos = clientes.filter((c) => c.estado === "moroso").length;
  const ingresosMes = VENTAS.reduce((a, v) => a + v.monto, 0);

  const addCliente = (form) => {
    setClientes([...clientes, { ...form, id: clientes.length + 1, estado: "nuevo" }]);
    setShowModal(false);
  };

  return (
    <div className="w-full min-h-screen flex" style={{ backgroundColor: T.ink, ...sans }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 4px; }
      `}</style>

      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 flex flex-col py-6 px-4" style={{ backgroundColor: T.surface, borderRight: `1px solid ${T.border}` }}>
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: T.teal + "20", border: `1px solid ${T.teal}50` }}>
            <Radio size={16} color={T.teal} />
          </div>
          <div>
            <div className="text-sm leading-none" style={{ color: T.text, ...mono }}>ANDESNET</div>
            <div className="text-[10px] leading-none mt-1" style={{ color: T.muted }}>gestión de red</div>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map(({ key, label, icon: Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition-colors"
                style={{
                  backgroundColor: active ? T.teal + "15" : "transparent",
                  color: active ? T.teal : T.muted,
                  borderLeft: active ? `2px solid ${T.teal}` : "2px solid transparent",
                }}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto px-2">
          <div className="flex items-center gap-2 text-xs" style={{ color: T.muted }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: T.teal }} />
            Red estable
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <div className="flex items-center justify-between px-8 py-5" style={{ borderBottom: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2 text-sm" style={{ color: T.muted }}>
            <span style={{ color: T.text, ...mono }}>{NAV.find((n) => n.key === tab)?.label}</span>
          </div>
          <div className="flex items-center gap-4">
            <SignalBars />
            <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
              <Search size={14} color={T.muted} />
              <input
                placeholder="Buscar cliente..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent outline-none text-sm w-40"
                style={{ color: T.text }}
              />
            </div>
          </div>
        </div>

        <div className="p-8 overflow-y-auto">
          {tab === "dashboard" && (
            <>
              <div className="grid grid-cols-4 gap-4 mb-8">
                <KpiCard label="Clientes activos" value={activos} delta="+3" positive sub="este mes" />
                <KpiCard label="Ingresos julio" value={`$${ingresosMes.toFixed(2)}`} delta="+11.4%" positive sub="vs junio" />
                <KpiCard label="Cuentas morosas" value={morosos} delta="-1" positive sub="vs junio" />
                <KpiCard label="Ticket promedio" value={`$${(ingresosMes / VENTAS.length).toFixed(2)}`} delta="+2.1%" positive sub="por venta" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 rounded-xl p-5" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
                  <SectionTitle>Ingresos mensuales</SectionTitle>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={VENTAS_MENSUALES}>
                      <CartesianGrid stroke={T.border} vertical={false} />
                      <XAxis dataKey="mes" stroke={T.muted} tick={{ fill: T.muted, fontSize: 12 }} />
                      <YAxis stroke={T.muted} tick={{ fill: T.muted, fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text }} />
                      <Line type="monotone" dataKey="ingresos" stroke={T.teal} strokeWidth={2} dot={{ r: 3, fill: T.teal }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-xl p-5" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
                  <SectionTitle>Top productos</SectionTitle>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={TOP_PRODUCTOS} layout="vertical">
                      <XAxis type="number" stroke={T.muted} tick={{ fill: T.muted, fontSize: 11 }} />
                      <YAxis dataKey="nombre" type="category" stroke={T.muted} tick={{ fill: T.muted, fontSize: 11 }} width={90} />
                      <Tooltip contentStyle={{ backgroundColor: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text }} />
                      <Bar dataKey="unidades" fill={T.teal} radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {tab === "clientes" && (
            <>
              <SectionTitle
                action={
                  <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm"
                    style={{ backgroundColor: T.teal, color: T.ink, ...sans }}
                  >
                    <Plus size={15} /> Nuevo cliente
                  </button>
                }
              >
                Clientes ({clientesFiltrados.length})
              </SectionTitle>
              <Table columns={["Nombre", "Cédula", "Teléfono", "Plan", "Dirección", "Estado", ""]}>
                {clientesFiltrados.map((c) => (
                  <tr key={c.id} style={{ borderTop: `1px solid ${T.border}` }}>
                    <td className="px-4 py-3" style={{ color: T.text }}>{c.nombre}</td>
                    <td className="px-4 py-3" style={{ color: T.muted, ...mono }}>{c.cedula}</td>
                    <td className="px-4 py-3" style={{ color: T.muted, ...mono }}>{c.telefono}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{c.plan}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{c.direccion}</td>
                    <td className="px-4 py-3"><EstadoBadge estado={c.estado} /></td>
                    <td className="px-4 py-3"><ChevronRight size={15} color={T.muted} /></td>
                  </tr>
                ))}
              </Table>
            </>
          )}

          {tab === "productos" && (
            <>
              <SectionTitle>Inventario</SectionTitle>
              <div className="grid grid-cols-3 gap-4">
                {PRODUCTOS.map((p) => {
                  const Icon = p.icon;
                  const bajo = p.stock <= 6;
                  return (
                    <div key={p.id} className="rounded-xl p-5" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-md flex items-center justify-center" style={{ backgroundColor: T.teal + "15" }}>
                          <Icon size={16} color={T.teal} />
                        </div>
                        {bajo && (
                          <span className="text-[10px] rounded-full px-2 py-0.5" style={{ color: T.amber, backgroundColor: T.amber + "1A", ...mono }}>
                            stock bajo
                          </span>
                        )}
                      </div>
                      <div className="text-sm mb-1" style={{ color: T.text }}>{p.nombre}</div>
                      <div className="text-xs mb-3" style={{ color: T.muted }}>{p.categoria}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg" style={{ color: T.text, ...mono }}>${p.precio.toFixed(2)}</span>
                        <span className="text-xs" style={{ color: T.muted, ...mono }}>{p.stock} uds</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === "proveedores" && (
            <>
              <SectionTitle>Proveedores</SectionTitle>
              <Table columns={["Empresa", "Rubro", "Contacto", "Ciudad"]}>
                {PROVEEDORES.map((p) => (
                  <tr key={p.id} style={{ borderTop: `1px solid ${T.border}` }}>
                    <td className="px-4 py-3" style={{ color: T.text }}>{p.nombre}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{p.rubro}</td>
                    <td className="px-4 py-3" style={{ color: T.muted, ...mono }}>{p.contacto}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{p.ciudad}</td>
                  </tr>
                ))}
              </Table>
            </>
          )}

          {tab === "ventas" && (
            <>
              <SectionTitle>Ventas recientes</SectionTitle>
              <Table columns={["Fecha", "Cliente", "Detalle", "Método", "Monto"]}>
                {VENTAS.map((v) => (
                  <tr key={v.id} style={{ borderTop: `1px solid ${T.border}` }}>
                    <td className="px-4 py-3" style={{ color: T.muted, ...mono }}>{v.fecha}</td>
                    <td className="px-4 py-3" style={{ color: T.text }}>{v.cliente}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{v.detalle}</td>
                    <td className="px-4 py-3" style={{ color: T.muted }}>{v.metodo}</td>
                    <td className="px-4 py-3" style={{ color: T.teal, ...mono }}>${v.monto.toFixed(2)}</td>
                  </tr>
                ))}
              </Table>
            </>
          )}

          {tab === "reportes" && (
            <>
              <SectionTitle>Resumen ejecutivo</SectionTitle>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl p-5" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
                  <SectionTitle>Ingresos por mes</SectionTitle>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={VENTAS_MENSUALES}>
                      <CartesianGrid stroke={T.border} vertical={false} />
                      <XAxis dataKey="mes" stroke={T.muted} tick={{ fill: T.muted, fontSize: 12 }} />
                      <YAxis stroke={T.muted} tick={{ fill: T.muted, fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text }} />
                      <Bar dataKey="ingresos" fill={T.teal} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="rounded-xl p-5 flex flex-col gap-4 justify-center" style={{ backgroundColor: T.surface, border: `1px solid ${T.border}` }}>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: T.muted }}>Total clientes</span>
                    <span style={{ color: T.text, ...mono }}>{clientes.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: T.muted }}>Tasa de morosidad</span>
                    <span style={{ color: T.red, ...mono }}>{((morosos / clientes.length) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: T.muted }}>Productos en stock bajo</span>
                    <span style={{ color: T.amber, ...mono }}>{PRODUCTOS.filter((p) => p.stock <= 6).length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: T.muted }}>Proveedores activos</span>
                    <span style={{ color: T.text, ...mono }}>{PROVEEDORES.length}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {showModal && <ModalNuevoCliente onClose={() => setShowModal(false)} onSave={addCliente} />}
    </div>
  );
}