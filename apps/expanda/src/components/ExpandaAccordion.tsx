import { useState, type ReactNode } from 'react'
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Heart,
  LayoutDashboard,
  MapPin,
  Settings,
  Shield,
  User,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@free-astro-templates/ui'

type SectionId = 'manage' | 'location' | 'hobbies'

interface SectionProps {
  id: SectionId
  label: string
  icon: LucideIcon
  /** Tailwind tint classes for the icon tile (kept literal for class scanning). */
  tint: string
  open: boolean
  onToggle: (id: SectionId) => void
  children: ReactNode
}

function AccordionSection({ id, label, icon: Icon, tint, open, onToggle, children }: SectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between p-6 text-left font-semibold text-lg hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        aria-expanded={open}
      >
        <span className="flex items-center space-x-3">
          <span className={`p-2 ${tint} rounded-lg`}>
            <Icon className="w-6 h-6" aria-hidden="true" />
          </span>
          <span>{label}</span>
        </span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-slate-400" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3">
          {children}
        </div>
      )}
    </div>
  )
}

interface RowProps {
  icon: LucideIcon
  label: string
  status: string
  /** Tailwind classes for the status pill (kept literal for class scanning). */
  statusTint: string
}

function ManageRow({ icon: Icon, label, status, statusTint }: RowProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-colors cursor-pointer">
      <span className="flex items-center space-x-3">
        <Icon className="w-5 h-5 text-indigo-500" aria-hidden="true" />
        <span className="font-medium text-slate-700">{label}</span>
      </span>
      <Badge className={`font-semibold py-1 ${statusTint}`}>{status}</Badge>
    </div>
  )
}

/**
 * Interactive accordion — the only client-side code on the page. The header,
 * footer and page shell live in src/pages/index.astro as static HTML.
 */
export default function ExpandaAccordion() {
  const [openSection, setOpenSection] = useState<SectionId | null>('manage')

  const toggleSection = (section: SectionId) => {
    setOpenSection(openSection === section ? null : section)
  }

  return (
    <div className="space-y-4">
      <AccordionSection
        id="manage"
        label="Manage"
        icon={LayoutDashboard}
        tint="bg-indigo-50 text-indigo-600"
        open={openSection === 'manage'}
        onToggle={toggleSection}
      >
        <ManageRow
          icon={User}
          label="01 Account"
          status="Active"
          statusTint="bg-indigo-50 text-indigo-600"
        />
        <ManageRow
          icon={Settings}
          label="02 Settings"
          status="Config"
          statusTint="bg-slate-100 text-slate-600"
        />
        <ManageRow
          icon={Shield}
          label="03 Profile"
          status="Secure"
          statusTint="bg-emerald-50 text-emerald-600"
        />
      </AccordionSection>

      <AccordionSection
        id="location"
        label="Location"
        icon={MapPin}
        tint="bg-purple-50 text-purple-600"
        open={openSection === 'location'}
        onToggle={toggleSection}
      >
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center space-x-2 text-purple-600 font-medium">
            <Compass className="w-5 h-5" aria-hidden="true" />
            <span>Regional Headquarters</span>
          </div>
          <p className="text-sm text-slate-600">
            Global operations hub managing regional nodes, security routing, and localized data
            compliance.
          </p>
        </div>
      </AccordionSection>

      <AccordionSection
        id="hobbies"
        label="Hobbies"
        icon={Heart}
        tint="bg-pink-50 text-pink-600"
        open={openSection === 'hobbies'}
        onToggle={toggleSection}
      >
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center space-x-2 text-pink-600 font-medium">
            <Camera className="w-5 h-5" aria-hidden="true" />
            <span>{'Photography & Hiking'}</span>
          </div>
          <p className="text-sm text-slate-600">
            Exploring wilderness landscapes, nature photography, and open-source contribution during
            weekends.
          </p>
        </div>
      </AccordionSection>
    </div>
  )
}
