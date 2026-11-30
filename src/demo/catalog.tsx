import { InfoIcon } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const sections = [
  ["button", "Button"],
  ["input", "Input"],
  ["textarea", "Textarea"],
  ["label", "Label"],
  ["checkbox", "Checkbox"],
  ["radio", "Radio"],
  ["switch", "Switch"],
  ["select", "Select"],
  ["dialog", "Dialog"],
  ["dropdown-menu", "Dropdown menu"],
  ["tabs", "Tabs"],
  ["popover", "Popover"],
  ["tooltip", "Tooltip"],
  ["card", "Card"],
  ["badge", "Badge"],
  ["avatar", "Avatar"],
  ["separator", "Separator"],
  ["alert", "Alert"],
  ["accordion", "Accordion"],
] as const

function LighthouseMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 text-foreground">
      <path d="M11 27V16.2L16 11l5 5.2V27" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 27h14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 11V6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 8h8" stroke="currentColor" className="text-primary" strokeWidth="1.5" />
    </svg>
  )
}

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  const mode = theme === "dark" ? "dark" : "light"

  return (
    <div className="flex items-center gap-1 rounded-md border border-border bg-card p-0.5">
      <Button
        size="sm"
        variant={mode === "light" ? "default" : "ghost"}
        aria-pressed={mode === "light"}
        onClick={() => setTheme("light")}
      >
        Light
      </Button>
      <Button
        size="sm"
        variant={mode === "dark" ? "default" : "ghost"}
        aria-pressed={mode === "dark"}
        onClick={() => setTheme("dark")}
      >
        Dark
      </Button>
    </div>
  )
}

function Specimen({
  id,
  title,
  note,
  source,
  children,
}: {
  id: string
  title: string
  note: string
  source: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-6 border-b border-border py-8">
      <div className="mb-4 grid gap-2">
        <h2 className="text-2xl font-medium">{title}</h2>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{note}</p>
        <code className="w-fit rounded-md bg-muted px-2 py-1 text-xs text-foreground">{source}</code>
      </div>
      <div className="rounded-md border border-border bg-card p-4">{children}</div>
    </section>
  )
}

export function Catalog() {
  return (
    <div className="min-h-svh">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <LighthouseMark />
            <div>
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Base kit</p>
              <h1 className="text-3xl leading-none font-medium">Lighthouse UI</h1>
            </div>
          </div>
          <ThemeSwitch />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-16">
        <div className="max-w-2xl py-8">
          <p className="text-lg leading-7">
            These are the base components for this repo. Import them from{" "}
            <code className="text-sm">src/components/ui</code>. Do not draw a new button, field, dialog,
            or menu from Figma or from another UI site.
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Paper neutrals, ink navy, and a lamp amber accent. Headings are Fraunces. Body text is
            Source Sans 3. Corners are tight on purpose, so this does not read as the default shadcn
            gray kit. Press <kbd className="rounded-sm border border-border px-1">d</kbd> to toggle the
            theme.
          </p>
        </div>

        <nav aria-label="Components" className="flex flex-wrap gap-2 pb-2">
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-md border border-border bg-card px-2 py-1 text-sm hover:bg-accent"
            >
              {label}
            </a>
          ))}
        </nav>

        <Specimen
          id="button"
          title="Button"
          note="Use for actions. Pick a variant instead of inventing a new button style."
          source='import { Button } from "@/components/ui/button"'
        >
          <div className="flex flex-wrap items-center gap-2">
            <Button>Save watch</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Specimen>

        <Specimen
          id="input"
          title="Input"
          note="Single-line text. Pair it with a Label."
          source='import { Input } from "@/components/ui/input"'
        >
          <div className="grid max-w-sm gap-2">
            <Label htmlFor="station">Station name</Label>
            <Input id="station" placeholder="Cape Elizabeth" />
          </div>
        </Specimen>

        <Specimen
          id="textarea"
          title="Textarea"
          note="Multi-line text. Use Input when the answer is one line."
          source='import { Textarea } from "@/components/ui/textarea"'
        >
          <div className="grid max-w-lg gap-2">
            <Label htmlFor="log">Watch log</Label>
            <Textarea id="log" placeholder="Wind southeast, lamp trimmed at dusk." rows={4} />
          </div>
        </Specimen>

        <Specimen
          id="label"
          title="Label"
          note="Names a control. Use htmlFor with the control id, or wrap the control."
          source='import { Label } from "@/components/ui/label"'
        >
          <div className="grid max-w-sm gap-2">
            <Label htmlFor="keeper">Keeper</Label>
            <Input id="keeper" defaultValue="A. Hale" />
          </div>
        </Specimen>

        <Specimen
          id="checkbox"
          title="Checkbox"
          note="A single on/off choice, or a list of independent choices."
          source='import { Checkbox } from "@/components/ui/checkbox"'
        >
          <div className="grid gap-3">
            <Label>
              <Checkbox defaultChecked />
              Lamp is lit
            </Label>
            <Label>
              <Checkbox />
              Fog signal armed
            </Label>
          </div>
        </Specimen>

        <Specimen
          id="radio"
          title="Radio"
          note="One choice from a set. Use RadioGroup so the options stay exclusive."
          source='import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"'
        >
          <RadioGroup defaultValue="fixed" className="max-w-sm">
            <Label>
              <RadioGroupItem value="fixed" />
              Fixed light
            </Label>
            <Label>
              <RadioGroupItem value="flashing" />
              Flashing light
            </Label>
            <Label>
              <RadioGroupItem value="occulting" />
              Occulting light
            </Label>
          </RadioGroup>
        </Specimen>

        <Specimen
          id="switch"
          title="Switch"
          note="An immediate on/off setting, such as a preference that applies as soon as it changes."
          source='import { Switch } from "@/components/ui/switch"'
        >
          <Label>
            <Switch defaultChecked />
            Keep the night watch
          </Label>
        </Specimen>

        <Specimen
          id="select"
          title="Select"
          note="A closed list of options. Use this instead of a handwritten dropdown."
          source='import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"'
        >
          <div className="grid max-w-xs gap-2">
            <Label htmlFor="watch">Watch</Label>
            <Select
              defaultValue="first"
              items={{
                first: "First watch",
                middle: "Middle watch",
                morning: "Morning watch",
              }}
            >
              <SelectTrigger id="watch" className="w-full">
                <SelectValue placeholder="Choose a watch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="first">First watch</SelectItem>
                <SelectItem value="middle">Middle watch</SelectItem>
                <SelectItem value="morning">Morning watch</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Specimen>

        <Specimen
          id="dialog"
          title="Dialog"
          note="A modal for a short task or confirmation. It traps focus and closes from the keyboard."
          source='import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"'
        >
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Open station note</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Station note</DialogTitle>
                <DialogDescription>This dialog is the base modal. Do not build another one.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label htmlFor="note">Note</Label>
                <Input id="note" placeholder="Visibility 8 miles" />
              </div>
              <DialogFooter>
                <Button>File note</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Specimen>

        <Specimen
          id="dropdown-menu"
          title="Dropdown menu"
          note="A menu of actions opened from a button. Keyboard navigation comes from the primitive."
          source='import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"'
        >
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Station actions</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Watch</DropdownMenuLabel>
                <DropdownMenuItem>Trim the lamp</DropdownMenuItem>
                <DropdownMenuItem>Record the tide</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Close the station</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Specimen>

        <Specimen
          id="tabs"
          title="Tabs"
          note="Switch between panels in the same space. Each trigger and panel share a value."
          source='import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"'
        >
          <Tabs defaultValue="today">
            <TabsList>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="log">Log</TabsTrigger>
            </TabsList>
            <TabsContent value="today" className="pt-3">
              Wind southeast, sea slight.
            </TabsContent>
            <TabsContent value="log" className="pt-3">
              Last entry filed at dusk.
            </TabsContent>
          </Tabs>
        </Specimen>

        <Specimen
          id="popover"
          title="Popover"
          note="A small floating panel anchored to a control. Use Dialog when the task needs the whole screen."
          source='import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"'
        >
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Lamp status</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Lamp</PopoverTitle>
                <PopoverDescription>Burning steady since 16:40.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </Specimen>

        <Specimen
          id="tooltip"
          title="Tooltip"
          note="A short label for a control. Do not put required instructions only in a tooltip."
          source='import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"'
        >
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Bearing</TooltipTrigger>
            <TooltipContent>True north of the reef</TooltipContent>
          </Tooltip>
        </Specimen>

        <Specimen
          id="card"
          title="Card"
          note="A grouped block of content with a title and body."
          source='import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"'
        >
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Cape Elizabeth</CardTitle>
              <CardDescription>Fixed white light, 67 feet above the water.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>The lamp room is the only amber on an otherwise ink-and-paper surface.</p>
            </CardContent>
            <CardFooter className="border-t">
              <Button size="sm">Open log</Button>
            </CardFooter>
          </Card>
        </Specimen>

        <Specimen
          id="badge"
          title="Badge"
          note="A short status label. It is not a button."
          source='import { Badge } from "@/components/ui/badge"'
        >
          <div className="flex flex-wrap gap-2">
            <Badge>On watch</Badge>
            <Badge variant="secondary">Paper</Badge>
            <Badge variant="outline">Logged</Badge>
            <Badge variant="destructive">Overdue</Badge>
          </div>
        </Specimen>

        <Specimen
          id="avatar"
          title="Avatar"
          note="A person or station mark. Use a fallback when there is no image."
          source='import { Avatar, AvatarFallback } from "@/components/ui/avatar"'
        >
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>AH</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>LH</AvatarFallback>
            </Avatar>
          </div>
        </Specimen>

        <Specimen
          id="separator"
          title="Separator"
          note="A quiet divider between regions. It is not a border on every box."
          source='import { Separator } from "@/components/ui/separator"'
        >
          <div className="grid max-w-sm gap-3">
            <p>First watch</p>
            <Separator />
            <p>Middle watch</p>
            <div className="flex h-8 items-center gap-3">
              <span>Ink</span>
              <Separator orientation="vertical" />
              <span>Amber</span>
            </div>
          </div>
        </Specimen>

        <Specimen
          id="alert"
          title="Alert"
          note="A persistent message in the page. It stays until the layout changes, unlike a toast."
          source='import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"'
        >
          <Alert>
            <InfoIcon />
            <AlertTitle>Fog on the reach</AlertTitle>
            <AlertDescription>Sound the signal until the headland is visible again.</AlertDescription>
          </Alert>
        </Specimen>

        <Specimen
          id="accordion"
          title="Accordion"
          note="Stacked disclosures. Use this when several sections should stay on the page and open one at a time."
          source='import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"'
        >
          <Accordion defaultValue={["reuse"]} className="max-w-lg">
            <AccordionItem value="reuse">
              <AccordionTrigger>Reuse the kit</AccordionTrigger>
              <AccordionContent>Import the component that already exists before writing a new one.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="theme">
              <AccordionTrigger>Keep the theme</AccordionTrigger>
              <AccordionContent>
                Colors, radius, and type live in src/index.css. Do not swap them back to the default
                gray scale.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="source">
              <AccordionTrigger>Source of truth</AccordionTrigger>
              <AccordionContent>
                The files in src/components/ui are the components. Reference sites are not.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Specimen>
      </main>
    </div>
  )
}
