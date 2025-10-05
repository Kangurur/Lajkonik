"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Polish stop names for Kraków area
const polishStops = [
  "Kraków Główny",
  "Nowy Kleparz",
  "Dworzec Główny Zachód",
  "Teatr Bagatela",
  "Plac Inwalidów",
  "Rondo Mogilskie",
  "Politechnika",
  "Norymberska",
  "Czerwone Maki",
  "Bronowice",
  "Salwator",
  "Wawel",
  "Kazimierz",
  "Podgórze",
  "Kurdwanów",
  "Prokocim",
  "Bieżanów",
  "Nowa Huta",
  "Os. Centrum E",
  "Plac Centralny",
  "Mistrzejowice",
  "Czyżyny",
  "Łagiewniki",
  "Borek Fałęcki",
  "Ruczaj",
  "Krowodrza",
  "Azory",
  "Prądnik Czerwony",
  "Prądnik Biały",
  "Wzgórza Krzesławickie",
]

interface StopAutocompleteProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  id?: string
}

export function StopAutocomplete({ value, onValueChange, placeholder = "Select stop", id }: StopAutocompleteProps) {
  const [open, setOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-background border-border text-foreground hover:bg-secondary/50 hover:text-foreground focus:bg-background focus:text-foreground data-[state=open]:bg-background data-[state=open]:text-foreground"
        >
          <span className="text-foreground truncate">{value || placeholder}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 text-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput
            placeholder="Search stops..."
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="h-9"
          />
          <CommandList>
            <CommandEmpty>No stop found.</CommandEmpty>
            <CommandGroup>
              {polishStops
                .filter((stop) => stop.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((stop) => (
                  <CommandItem
                    key={stop}
                    value={stop}
                    onSelect={(currentValue) => {
                      onValueChange(currentValue === value ? "" : currentValue)
                      setOpen(false)
                      setSearchQuery("")
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", value === stop ? "opacity-100" : "opacity-0")} />
                    {stop}
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
