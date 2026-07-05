import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  AlertTriangle,
  Boxes,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Database,
  Download,
  FileDown,
  FileText,
  Grid3x3,
  Languages,
  Layers,
  Library,
  LayoutDashboard,
  Package,
  Palette,
  Percent,
  Plus,
  Printer,
  Ruler,
  Save,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Square,
  Settings,
  Trash2,
  Upload,
  User,
  Wrench
} from 'lucide-react'
import './styles.css'

const productTypes = [
  { id: 'windows', nameAr: 'شبابيك' },
  { id: 'doors', nameAr: 'أبواب' },
  { id: 'fixed', nameAr: 'ثابت' }
]

const products = {
  windows: [
    { id: 'sliding-window', nameAr: 'شباك جرار دلفتين', openingType: 'sliding', kind: 'window', leafCount: 2, base: 1850 },
    { id: 'hinged-window', nameAr: 'شباك مفصلي', openingType: 'hinged', kind: 'window', leafCount: 1, base: 1750 }
  ],
  doors: [
    { id: 'single-door', nameAr: 'باب مفصلي دلفة', openingType: 'hinged', kind: 'door', leafCount: 1, base: 2450 },
    { id: 'sliding-door', nameAr: 'باب جرار', openingType: 'sliding', kind: 'door', leafCount: 2, base: 2600 }
  ],
  fixed: [
    { id: 'fixed-glass', nameAr: 'ثابت زجاج كامل', openingType: 'fixed', kind: 'fixed', leafCount: 1, base: 1600 }
  ]
}

const series = [
  { id: 'sapa-4500', supplierName: 'Montall', nameAr: 'SAPA 4500', factor: 1.18, hasDeductions: true },
  { id: 'ps-premium', supplierName: 'Montall', nameAr: 'PS Premium', factor: 1.08, hasDeductions: true },
  { id: 'classic-7000', supplierName: 'Montall', nameAr: 'Classic 7000', factor: 1, hasDeductions: false }
]

const glassOptions = [
  { id: 'single-6', nameAr: 'زجاج سنجل 6 مم', price: 620 },
  { id: 'double-18', nameAr: 'دبل جلاس 18 مم', price: 980 },
  { id: 'reflective-blue', nameAr: 'عاكس أزرق', price: 1180 }
]

const colorOptions = [
  { id: 'white', nameAr: 'أبيض', price: 0 },
  { id: 'black', nameAr: 'أسود مطفي', price: 280 },
  { id: 'wood', nameAr: 'خشبي', price: 420 },
  { id: 'silver', nameAr: 'فضي', price: 160 }
]

const spacerOptions = [
  { id: '12mm', nameAr: 'فراغ 12 مم' },
  { id: '18mm', nameAr: 'فراغ 18 مم' }
]

const mockQuotations = [
  { number: 'EMG-2026-0018', customer: 'محمود عادل', phone: '0100 452 8891', total: 28450, date: '05 يوليو 2026' },
  { number: 'EMG-2026-0017', customer: 'شركة الرواد للتشطيبات', phone: '0114 239 5540', total: 41200, date: '04 يوليو 2026' },
  { number: 'EMG-2026-0016', customer: 'نهى سامي', phone: '0122 807 1182', total: 19750, date: '03 يوليو 2026' }
]

const formatNumber = (value) => new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(value)
const formatMoney = (value) => `${formatNumber(value)} EGP`

function App() {
  const [page, setPage] = React.useState('estimate')
  const [toast, setToast] = React.useState('')
  const [productTypeId, setProductTypeId] = React.useState('windows')
  const [productId, setProductId] = React.useState('sliding-window')
  const [seriesId, setSeriesId] = React.useState('sapa-4500')
  const [width, setWidth] = React.useState('120')
  const [height, setHeight] = React.useState('120')
  const [quantity, setQuantity] = React.useState('1')
  const [glassId, setGlassId] = React.useState('double-18')
  const [colorId, setColorId] = React.useState('black')
  const [spacerId, setSpacerId] = React.useState('18mm')
  const [customer, setCustomer] = React.useState({
    name: 'محمود عادل',
    phone: '0100 452 8891',
    address: 'التجمع الخامس - فيلا 22',
    notes: ''
  })
  const [cart, setCart] = React.useState([])
  const [savedNumber, setSavedNumber] = React.useState(null)

  const productList = products[productTypeId]
  const selectedProduct = productList.find((item) => item.id === productId) ?? productList[0]
  const selectedSeries = series.find((item) => item.id === seriesId) ?? series[0]
  const selectedGlass = glassOptions.find((item) => item.id === glassId) ?? glassOptions[0]
  const selectedColor = colorOptions.find((item) => item.id === colorId) ?? colorOptions[0]
  const estimate = React.useMemo(
    () => calculateEstimate({ selectedProduct, selectedSeries, selectedGlass, selectedColor, width, height, quantity }),
    [selectedProduct, selectedSeries, selectedGlass, selectedColor, width, height, quantity]
  )

  function changeProductType(nextId) {
    setProductTypeId(nextId)
    setProductId(products[nextId][0].id)
  }

  function showToast(message) {
    setToast(message)
    window.clearTimeout(window.__montallToast)
    window.__montallToast = window.setTimeout(() => setToast(''), 2200)
  }

  function addToQuotation() {
    setSavedNumber(null)
    setCart((items) => [
      ...items,
      {
        key: `${Date.now()}-${selectedProduct.id}`,
        productName: selectedProduct.nameAr,
        seriesName: `${selectedSeries.supplierName} - ${selectedSeries.nameAr}`,
        request: { width, height, quantity },
        result: estimate
      }
    ])
    showToast('تم إضافة البند إلى المقايسة التجريبية')
  }

  function saveQuotation() {
    if (!cart.length) return showToast('أضف بند واحد على الأقل قبل الحفظ')
    setSavedNumber('EMG-2026-0019')
    setCart([])
    showToast('تم حفظ المقايسة داخل واجهة العرض فقط')
  }

  return (
    <div className="app">
      <TopBar page={page} setPage={setPage} showToast={showToast} />
      <main className="app-main">
        {page === 'estimate' && (
          <EstimatePage
            productTypeId={productTypeId}
            productId={productId}
            seriesId={seriesId}
            width={width}
            height={height}
            quantity={quantity}
            glassId={glassId}
            colorId={colorId}
            spacerId={spacerId}
            customer={customer}
            cart={cart}
            savedNumber={savedNumber}
            estimate={estimate}
            selectedProduct={selectedProduct}
            selectedSeries={selectedSeries}
            changeProductType={changeProductType}
            setProductId={setProductId}
            setSeriesId={setSeriesId}
            setWidth={setWidth}
            setHeight={setHeight}
            setQuantity={setQuantity}
            setGlassId={setGlassId}
            setColorId={setColorId}
            setSpacerId={setSpacerId}
            setCustomer={setCustomer}
            setCart={setCart}
            addToQuotation={addToQuotation}
            saveQuotation={saveQuotation}
            showToast={showToast}
          />
        )}
        {page === 'quotations' && <QuotationsPage showToast={showToast} />}
        {page === 'admin' && <AdminPreview />}
      </main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function TopBar({ page, setPage, showToast }) {
  const nav = [
    { id: 'estimate', label: 'المقايسة', icon: Calculator },
    { id: 'quotations', label: 'المقايسات', icon: FileText },
    { id: 'admin', label: 'لوحة المدير', icon: LayoutDashboard }
  ]

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-logo">
            <img src="/logo.png" alt="Montall" />
          </div>
          <div className="brand-copy">
            <strong>Montall</strong>
            <span>نظام مقايسات الألومنيوم</span>
          </div>
        </div>

        <nav className="top-nav">
          {nav.map((item) => {
            const Icon = item.icon
            return (
              <button key={item.id} className={page === item.id ? 'nav-link active' : 'nav-link'} onClick={() => setPage(item.id)}>
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="top-actions">
          <button className="btn-ghost on-dark" onClick={() => showToast('تبديل اللغة شكلي فقط في نسخة العرض')}>
            <Languages size={20} />
            <span>English</span>
          </button>
          <button className="btn-gold" onClick={() => showToast('دخول المدير شكلي فقط - لا يوجد Auth حقيقي')}>
            <ShieldCheck size={20} />
            <span>دخول المدير</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function EstimatePage(props) {
  const {
    productTypeId,
    productId,
    seriesId,
    width,
    height,
    quantity,
    glassId,
    colorId,
    spacerId,
    customer,
    cart,
    savedNumber,
    estimate,
    selectedProduct,
    selectedSeries,
    changeProductType,
    setProductId,
    setSeriesId,
    setWidth,
    setHeight,
    setQuantity,
    setGlassId,
    setColorId,
    setSpacerId,
    setCustomer,
    setCart,
    addToQuotation,
    saveQuotation,
    showToast
  } = props

  return (
    <div className="estimate-grid">
      <section className="card input-card">
        <div className="section-head">
          <h1>إنشاء مقايسة</h1>
          <span className="soft-badge">Frontend-only Mock Data</span>
        </div>

        <div className="chips-row">
          {productTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => changeProductType(type.id)}
              className={type.id === productTypeId ? 'chip active' : 'chip'}
            >
              {type.nameAr}
            </button>
          ))}
        </div>

        <div className="form-grid two-cols">
          <Field label="المنتج">
            <Select value={productId} onChange={(event) => setProductId(event.target.value)}>
              {products[productTypeId].map((product) => (
                <option key={product.id} value={product.id}>{product.nameAr}</option>
              ))}
            </Select>
          </Field>
          <Field label="السلسلة" hint={!selectedSeries.hasDeductions ? 'قيم تقريبية' : undefined}>
            <Select value={seriesId} onChange={(event) => setSeriesId(event.target.value)}>
              {series.map((item) => (
                <option key={item.id} value={item.id}>{item.supplierName} - {item.nameAr}</option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="opening-panel">
          <div className="opening-box">
            <OpeningPreview
              openingType={selectedProduct.openingType}
              kind={selectedProduct.kind}
              leafCount={selectedProduct.leafCount}
              width={Number(width)}
              height={Number(height)}
            />
          </div>
        </div>

        <div className="dimensions-panel">
          <div className="dimension-field">
            <span>العرض (cm)</span>
            <input type="number" inputMode="decimal" min="0" value={width} onChange={(event) => setWidth(event.target.value)} />
          </div>
          <div className="multiply">×</div>
          <div className="dimension-field">
            <span>الارتفاع (cm)</span>
            <input type="number" inputMode="decimal" min="0" value={height} onChange={(event) => setHeight(event.target.value)} />
          </div>
          <div className="qty-field">
            <span>العدد</span>
            <input type="number" inputMode="numeric" min="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
          </div>
        </div>

        <div className="form-grid two-cols">
          <Field label="الزجاج">
            <Select value={glassId} onChange={(event) => setGlassId(event.target.value)}>
              {glassOptions.map((item) => <option key={item.id} value={item.id}>{item.nameAr}</option>)}
            </Select>
          </Field>
          <Field label="اللون">
            <Select value={colorId} onChange={(event) => setColorId(event.target.value)}>
              {colorOptions.map((item) => <option key={item.id} value={item.id}>{item.nameAr}</option>)}
            </Select>
          </Field>
          <Field label="فراغ الزجاج (دبل)">
            <Select value={spacerId} onChange={(event) => setSpacerId(event.target.value)}>
              {spacerOptions.map((item) => <option key={item.id} value={item.id}>{item.nameAr}</option>)}
            </Select>
          </Field>
        </div>

        <div className="form-actions">
          <button className="btn-primary large" onClick={addToQuotation}>
            <Plus size={20} />
            إضافة للمقايسة
          </button>
        </div>
      </section>

      <aside className="side-stack">
        <CustomerCard customer={customer} setCustomer={setCustomer} />
        <SummaryPanel result={estimate} quantity={Number(quantity) || 1} />
      </aside>

      {savedNumber && (
        <section className="card saved-card">
          <CheckCircle2 className="success-icon" size={28} />
          <div className="saved-text">
            <strong>تم حفظ المقايسة - {savedNumber}</strong>
            <span>الحفظ هنا شكلي فقط داخل نسخة العرض.</span>
          </div>
          <button className="btn-primary" onClick={() => showToast('تصدير PDF شكلي فقط في نسخة العرض')}>
            <FileDown size={20} />
            تصدير PDF
          </button>
        </section>
      )}

      {cart.length > 0 && (
        <QuotationCart cart={cart} setCart={setCart} customer={customer} saveQuotation={saveQuotation} />
      )}
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
      {children}
    </label>
  )
}

function Select(props) {
  return <select className="select" {...props} />
}

function CustomerCard({ customer, setCustomer }) {
  const [expanded, setExpanded] = React.useState(false)
  const update = (key, value) => setCustomer((current) => ({ ...current, [key]: value }))

  return (
    <div className="card customer-card">
      <div className="customer-title">
        <User size={18} />
        <span>العميل</span>
      </div>
      <div className="customer-grid">
        <input className="text-input" placeholder="اسم العميل" value={customer.name} onChange={(event) => update('name', event.target.value)} />
        <input className="text-input" placeholder="رقم الهاتف" value={customer.phone} onChange={(event) => update('phone', event.target.value)} />
      </div>
      <button type="button" className="expand-btn" onClick={() => setExpanded((value) => !value)}>
        <ChevronDown size={14} className={expanded ? 'rotated' : ''} />
        العنوان / ملاحظات
      </button>
      {expanded && (
        <div className="expanded-fields">
          <input className="text-input" placeholder="العنوان" value={customer.address} onChange={(event) => update('address', event.target.value)} />
          <input className="text-input" placeholder="ملاحظات" value={customer.notes} onChange={(event) => update('notes', event.target.value)} />
        </div>
      )}
    </div>
  )
}

function SummaryPanel({ result, quantity }) {
  return (
    <aside className="card summary-panel">
      <h2>ملخص السعر</h2>
      <GroupLabel>الخامات</GroupLabel>
      <div className="summary-lines">
        <Line icon={Ruler} label="المساحة" value={`${formatNumber(result.area)} m²`} />
        <Line icon={Layers} label={`قطاعات - ${result.weightKg.toFixed(1)} kg`} value={formatMoney(result.aluminiumCost)} />
        <Line icon={Square} label="الزجاج" value={formatMoney(result.glassCost)} />
        <Line icon={Grid3x3} label="السلك" value={result.meshCost ? formatMoney(result.meshCost) : '-'} />
        <Line icon={Wrench} label="الإكسسوارات" value={formatMoney(result.accessoriesCost)} />
        <Line label="الإجمالي قبل الإضافات" value={formatMoney(result.subtotal)} strong />
      </div>

      <GroupLabel>الهالك - المصنعية - الربح</GroupLabel>
      <div className="summary-lines">
        {result.pricingLines.map((line) => (
          <Line key={line.id} icon={Percent} label={line.name} value={formatMoney(line.amount)} accent />
        ))}
      </div>

      <div className="warning-box">
        <AlertTriangle size={14} />
        <span>الأرقام Mock للتجربة البصرية وليست أسعار تسليم نهائية.</span>
      </div>

      <div className="final-price">
        {quantity > 1 && <div className="quantity-note">العدد: {quantity} × {formatMoney(result.unitPrice)}</div>}
        <div className="price-box">
          <span>السعر النهائي</span>
          <strong>{formatNumber(result.lineTotal)}</strong>
          <small>EGP</small>
        </div>
      </div>
    </aside>
  )
}

function GroupLabel({ children }) {
  return <div className="group-label">{children}</div>
}

function Line({ icon: Icon, label, value, strong, accent }) {
  return (
    <div className={strong ? 'summary-line strong' : accent ? 'summary-line accent' : 'summary-line'}>
      <span>{Icon && <Icon size={15} />} {label}</span>
      <b>{value}</b>
    </div>
  )
}

function OpeningPreview({ openingType, kind, leafCount, width, height }) {
  const aspect = width > 0 && height > 0 ? Math.max(0.5, Math.min(2.3, width / height)) : 1.25
  const leaves = Math.max(1, leafCount || 1)

  return (
    <svg viewBox="0 0 320 210" className="opening-svg" role="img" aria-label="opening preview">
      <rect x="20" y="22" width="280" height="166" rx="5" fill="#f8fbff" stroke="#234f87" strokeWidth="7" />
      <g transform={`translate(${160 - 92 * aspect / 1.25}, 42)`}>
        {Array.from({ length: leaves }).map((_, index) => {
          const paneW = (184 * aspect / 1.25) / leaves
          const x = index * paneW
          return (
            <g key={index}>
              <rect x={x} y="0" width={paneW - 5} height="126" rx="2" fill="#dbeafe" stroke="#93b4d9" strokeWidth="2" />
              {openingType === 'hinged' && <polyline points={`${x + 6},8 ${x + paneW - 12},116 ${x + 6},116`} fill="none" stroke="#2f66a8" strokeWidth="2" />}
              {kind === 'door' && index === leaves - 1 && <circle cx={x + paneW - 18} cy="63" r="4" fill="#0f2036" />}
            </g>
          )
        })}
      </g>
      {openingType === 'sliding' && (
        <g stroke="#2f66a8" strokeWidth="2.5" fill="none">
          <line x1="96" y1="176" x2="224" y2="176" />
          <polyline points="104,170 96,176 104,182" />
          <polyline points="216,170 224,176 216,182" />
        </g>
      )}
    </svg>
  )
}

function QuotationCart({ cart, setCart, customer, saveQuotation }) {
  const total = cart.reduce((sum, item) => sum + item.result.lineTotal, 0)

  return (
    <section className="card cart-card">
      <div className="cart-title">
        <ShoppingCart size={20} />
        <h2>المقايسات</h2>
        <span>{cart.length}</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>المنتج</th>
              <th>السلسلة</th>
              <th>العرض × الارتفاع</th>
              <th>العدد</th>
              <th>السعر النهائي</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.key}>
                <td><strong>{item.productName}</strong></td>
                <td>{item.seriesName}</td>
                <td>{item.request.width}×{item.request.height}</td>
                <td>{item.request.quantity}</td>
                <td><strong>{formatMoney(item.result.lineTotal)}</strong></td>
                <td>
                  <button className="icon-button" onClick={() => setCart((items) => items.filter((row) => row.key !== item.key))}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="4">السعر النهائي</td>
              <td colSpan="2">{formatMoney(total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="cart-actions">
        <span>{customer.name ? `العميل: ${customer.name}` : 'أدخل بيانات العميل قبل الحفظ'}</span>
        <button className="btn-gold large" onClick={saveQuotation}>
          <Save size={20} />
          حفظ المقايسة
        </button>
      </div>
    </section>
  )
}

function QuotationsPage({ showToast }) {
  return (
    <section className="card page-card">
      <div className="section-head">
        <h1>سجل المقايسات</h1>
        <button className="btn-primary" onClick={() => showToast('الطباعة شكلية فقط في نسخة العرض')}>
          <Printer size={18} />
          طباعة
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>رقم المقايسة</th>
              <th>العميل</th>
              <th>الهاتف</th>
              <th>التاريخ</th>
              <th>الإجمالي</th>
            </tr>
          </thead>
          <tbody>
            {mockQuotations.map((quote) => (
              <tr key={quote.number}>
                <td><strong>{quote.number}</strong></td>
                <td>{quote.customer}</td>
                <td>{quote.phone}</td>
                <td>{quote.date}</td>
                <td><strong>{formatMoney(quote.total)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function AdminPreview() {
  const [section, setSection] = React.useState('overview')
  const nav = [
    { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
    { id: 'pricing', label: 'التسعير', icon: Percent },
    { id: 'profiles', label: 'القطاعات', icon: Boxes },
    { id: 'advanced', label: 'Advanced', icon: SlidersHorizontal },
    { id: 'glass', label: 'الزجاج', icon: Square },
    { id: 'colors', label: 'الألوان', icon: Palette },
    { id: 'products', label: 'المنتجات', icon: Package },
    { id: 'library', label: 'المكتبة', icon: Library },
    { id: 'company', label: 'الشركة', icon: Building2 },
    { id: 'settings', label: 'الإعدادات', icon: Settings }
  ]

  return (
    <section className="admin-shell">
      <nav className="card admin-nav">
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} className={section === id ? 'admin-nav-item active' : 'admin-nav-item'} onClick={() => setSection(id)}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="admin-content">
        {section === 'overview' && <AdminOverview />}
        {section === 'pricing' && <AdminPricing />}
        {section === 'profiles' && <AdminProfiles />}
        {section === 'advanced' && <AdminAdvanced />}
        {section === 'glass' && <AdminGlass />}
        {section === 'colors' && <AdminColors />}
        {section === 'products' && <AdminProducts />}
        {section === 'library' && <AdminLibrary />}
        {section === 'company' && <AdminCompany />}
        {section === 'settings' && <AdminSettings />}
      </div>
    </section>
  )
}

function AdminOverview() {
  const stats = [
    ['المنتجات', '18'],
    ['السلاسل', '9'],
    ['القطاعات', '94'],
    ['المقايسات', '128'],
    ['الزجاج', '7'],
    ['الإكسسوارات', '12']
  ]

  return (
    <div className="admin-stack">
      <div className="admin-title-row">
        <div>
          <h1>لوحة المدير</h1>
          <p>موك أب لإظهار شكل إدارة النظام للعميل، بدون حفظ حقيقي أو قاعدة بيانات.</p>
        </div>
        <span className="soft-badge">Demo Admin</span>
      </div>
      <div className="admin-stat-grid">
        {stats.map(([label, value]) => (
          <article className="card admin-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
      <div className="card admin-panel">
        <div className="panel-head">
          <h2>آخر نشاط</h2>
          <button className="btn-ghost">عرض الكل</button>
        </div>
        <div className="admin-activity">
          <ActivityLine label="تم تحديث سعر قطاع SAPA 4500" time="اليوم 10:45 ص" />
          <ActivityLine label="تمت إضافة لون أسود مطفي" time="أمس" />
          <ActivityLine label="تم تصدير مقايسة EMG-2026-0018" time="03 يوليو 2026" />
        </div>
      </div>
    </div>
  )
}

function ActivityLine({ label, time }) {
  return (
    <div className="activity-line">
      <span>{label}</span>
      <small>{time}</small>
    </div>
  )
}

function AdminPricing() {
  const rows = [
    ['هالك', 'percent', 'subtotal', '7', true],
    ['مصنعية', 'per_m2', 'openingArea', '260', true],
    ['ربح', 'percent', 'runningTotal', '12', true],
    ['تركيب', 'fixed', 'unit', '550', true]
  ]

  return (
    <AdminTablePanel title="إعدادات التسعير" action="إضافة بند">
      <table>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>النوع</th>
            <th>الأساس</th>
            <th>القيمة</th>
            <th>فعال</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td><input className="mini-input" defaultValue={row[0]} /></td>
              <td><select className="mini-input" defaultValue={row[1]}><option>percent</option><option>per_m2</option><option>fixed</option></select></td>
              <td><select className="mini-input" defaultValue={row[2]}><option>subtotal</option><option>runningTotal</option><option>openingArea</option><option>unit</option></select></td>
              <td><input className="mini-input number" defaultValue={row[3]} /></td>
              <td><input type="checkbox" defaultChecked={row[4]} /></td>
              <td><button className="icon-button"><Save size={16} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminTablePanel>
  )
}

function AdminProfiles() {
  const rows = [
    ['M-4500-FRM', 'SAPA 4500', 'فريم', '1.25 kg/m', '185 EGP/kg'],
    ['M-4500-SASH', 'SAPA 4500', 'دلفة', '1.08 kg/m', '185 EGP/kg'],
    ['PS-LOCK', 'PS Premium', 'قفل', '0.72 kg/m', '210 EGP/kg'],
    ['CL-TRACK', 'Classic 7000', 'سكة', '0.94 kg/m', '165 EGP/kg']
  ]
  return <SimpleRows title="القطاعات والأسعار" action="إضافة قطاع" headers={['الكود', 'السلسلة', 'الدور', 'الوزن', 'السعر']} rows={rows} />
}

function AdminAdvanced() {
  const rows = [
    ['شباك جرار دلفتين', 'فريم', 'M-4500-FRM', 'W + H × 2'],
    ['شباك جرار دلفتين', 'دلفة', 'M-4500-SASH', '(W - 7) / 2'],
    ['باب مفصلي', 'مفصلة', 'PS-HINGE', '3 قطع لكل دلفة']
  ]
  return <SimpleRows title="Advanced Mode - تكوين المنتجات" action="معاينة الحساب" headers={['المنتج', 'الدور', 'القطاع', 'المعادلة']} rows={rows} />
}

function AdminGlass() {
  const rows = [
    ['زجاج سنجل 6 مم', '620 EGP/m²', 'فعال'],
    ['دبل جلاس 18 مم', '980 EGP/m²', 'فعال'],
    ['عاكس أزرق', '1180 EGP/m²', 'فعال']
  ]
  return <SimpleRows title="الزجاج" action="إضافة زجاج" headers={['النوع', 'السعر', 'الحالة']} rows={rows} />
}

function AdminColors() {
  const colors = [
    ['أبيض', '#f8fafc', '0 EGP/m²'],
    ['أسود مطفي', '#111827', '280 EGP/m²'],
    ['خشبي', '#9a5b2f', '420 EGP/m²'],
    ['فضي', '#c7d0dc', '160 EGP/m²']
  ]

  return (
    <div className="card admin-panel">
      <div className="panel-head">
        <h2>الألوان</h2>
        <button className="btn-gold"><Plus size={18} /> إضافة لون</button>
      </div>
      <div className="color-grid">
        {colors.map(([name, color, price]) => (
          <article className="color-card" key={name}>
            <i style={{ background: color }} />
            <strong>{name}</strong>
            <span>{price}</span>
          </article>
        ))}
      </div>
    </div>
  )
}

function AdminProducts() {
  const rows = [
    ['شباك جرار دلفتين', 'شبابيك', 'جرار', 'فعال'],
    ['شباك مفصلي', 'شبابيك', 'مفصلي', 'فعال'],
    ['باب مفصلي دلفة', 'أبواب', 'مفصلي', 'فعال'],
    ['ثابت زجاج كامل', 'ثابت', 'ثابت', 'فعال']
  ]
  return <SimpleRows title="المنتجات" action="إضافة منتج" headers={['الاسم', 'النوع', 'طريقة الفتح', 'الحالة']} rows={rows} />
}

function AdminLibrary() {
  return (
    <div className="admin-stack">
      <div className="card admin-panel">
        <div className="panel-head">
          <h2>المكتبة والاستيراد</h2>
          <button className="btn-gold"><Upload size={18} /> استيراد Excel</button>
        </div>
        <div className="library-drop">
          <Database size={34} />
          <strong>اسحب ملف الأسعار هنا</strong>
          <span>واجهة شكلية لعرض استيراد كتالوج المورد ومراجعة التغييرات قبل الاعتماد.</span>
        </div>
      </div>
      <SimpleRows title="سجل الاستيراد" headers={['الملف', 'التاريخ', 'التغييرات', 'الحالة']} rows={[
        ['montall-price-list.xlsx', '05 يوليو 2026', '+12 / تحديث 34', 'تم الاعتماد'],
        ['glass-update.xlsx', '02 يوليو 2026', 'تحديث 3', 'مراجعة']
      ]} />
    </div>
  )
}

function AdminCompany() {
  return (
    <div className="card admin-panel">
      <div className="panel-head">
        <h2>بيانات الشركة</h2>
        <button className="btn-primary"><Save size={18} /> حفظ شكلي</button>
      </div>
      <div className="company-form">
        <img src="/logo.png" alt="Montall logo" />
        <Field label="اسم الشركة"><input className="text-input" defaultValue="Montall Aluminium" /></Field>
        <Field label="الهاتف"><input className="text-input" defaultValue="0100 000 0000" /></Field>
        <Field label="العنوان"><input className="text-input" defaultValue="القاهرة - مصر" /></Field>
        <Field label="ملاحظات الفاتورة"><input className="text-input" defaultValue="الأسعار تقريبية وخاضعة للمراجعة النهائية." /></Field>
      </div>
    </div>
  )
}

function AdminSettings() {
  const rows = [
    ['سعر السلك للمتر', '180'],
    ['إكسسوارات افتراضية', '780'],
    ['بادئة رقم المقايسة', 'EMG'],
    ['عملة العرض', 'EGP']
  ]
  return (
    <div className="admin-stack">
      <AdminTablePanel title="الإعدادات العامة" action="حفظ">
        <table>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td><strong>{label}</strong></td>
                <td><input className="mini-input" defaultValue={value} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminTablePanel>
      <div className="card backup-panel">
        <div>
          <h2>Backup / Restore</h2>
          <p>أزرار شكلية فقط لتوضيح مكان النسخ الاحتياطي في النظام الحقيقي.</p>
        </div>
        <button className="btn-primary"><Download size={18} /> Backup</button>
        <button className="btn-ghost"><Upload size={18} /> Restore</button>
      </div>
    </div>
  )
}

function AdminTablePanel({ title, action, children }) {
  return (
    <div className="card admin-panel">
      <div className="panel-head">
        <h2>{title}</h2>
        {action && <button className="btn-gold"><Plus size={18} /> {action}</button>}
      </div>
      <div className="table-wrap">{children}</div>
    </div>
  )
}

function SimpleRows({ title, action, headers, rows }) {
  return (
    <AdminTablePanel title={title} action={action}>
      <table>
        <thead>
          <tr>
            {headers.map((header) => <th key={header}>{header}</th>)}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('-')}>
              {row.map((cell) => <td key={cell}>{cell}</td>)}
              <td><button className="icon-button"><Save size={16} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminTablePanel>
  )
}

function calculateEstimate({ selectedProduct, selectedSeries, selectedGlass, selectedColor, width, height, quantity }) {
  const area = Math.max((Number(width) * Number(height)) / 10000, 0.25)
  const qty = Math.max(Number(quantity) || 1, 1)
  const weightKg = area * selectedSeries.factor * (selectedProduct.kind === 'door' ? 8.6 : 6.8)
  const aluminiumCost = area * selectedProduct.base * selectedSeries.factor
  const glassCost = area * selectedGlass.price
  const meshCost = selectedProduct.openingType === 'sliding' ? area * 180 : 0
  const accessoriesCost = selectedProduct.kind === 'door' ? 1150 : 780
  const colorCost = area * selectedColor.price
  const subtotal = aluminiumCost + glassCost + meshCost + accessoriesCost + colorCost
  const pricingLines = [
    { id: 'waste', name: 'هالك 7%', amount: subtotal * 0.07 },
    { id: 'labor', name: 'مصنعية', amount: Math.max(area * 260, 550) },
    { id: 'profit', name: 'ربح 12%', amount: subtotal * 0.12 }
  ]
  const unitPrice = subtotal + pricingLines.reduce((sum, line) => sum + line.amount, 0)

  return {
    area,
    weightKg,
    aluminiumCost,
    glassCost,
    meshCost,
    accessoriesCost,
    subtotal,
    pricingLines,
    unitPrice,
    lineTotal: unitPrice * qty
  }
}

createRoot(document.getElementById('root')).render(<App />)
