'use client';

import React, { useState } from 'react';
import { Search, User } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Textarea,
} from '@nack/theme-next-pelagic';

const InputDemo = () => {
  const [sliderVal, setSliderVal] = useState([50]);
  const [switchOn, setSwitchOn] = useState(true);
  const [radioVal, setRadioVal] = useState('chicago');
  const [checks, setChecks] = useState<string[]>(['Chicago']);

  const toggleCheck = (city: string) => {
    setChecks((prev) => (prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]));
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>InputText & Icons</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Input placeholder="Default" />
              <Input placeholder="Disabled" disabled />
              <Input placeholder="Invalid" aria-invalid="true" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="relative">
                <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Username" className="pl-9" />
              </div>
              <div className="relative">
                <Input placeholder="Search" className="pr-9" />
                <Search className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Textarea & Slider</CardTitle></CardHeader>
          <CardContent className="grid gap-5">
            <Textarea placeholder="Your message..." rows={4} />
            <div className="grid gap-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Slider Value</span>
                <span className="font-semibold text-foreground">{sliderVal[0]}</span>
              </div>
              <Slider value={sliderVal} onValueChange={setSliderVal} max={100} step={1} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>RadioGroup, Checkbox & Switch</CardTitle></CardHeader>
          <CardContent className="grid gap-6">
            <div>
              <h4 className="mb-3 text-sm font-medium">RadioGroup</h4>
              <RadioGroup value={radioVal} onValueChange={setRadioVal} className="flex flex-wrap gap-4">
                {['chicago', 'losangeles', 'newyork'].map((c) => (
                  <div key={c} className="flex items-center gap-2">
                    <RadioGroupItem value={c} id={`r-${c}`} />
                    <Label htmlFor={`r-${c}`} className="capitalize">{c}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-medium">Checkbox</h4>
              <div className="flex flex-wrap gap-4">
                {['Chicago', 'Los Angeles', 'New York'].map((city) => (
                  <div key={city} className="flex items-center gap-2">
                    <Checkbox id={`c-${city}`} checked={checks.includes(city)} onCheckedChange={() => toggleCheck(city)} />
                    <Label htmlFor={`c-${city}`}>{city}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Switch id="input-switch" checked={switchOn} onCheckedChange={setSwitchOn} />
              <Label htmlFor="input-switch">Notifications ({switchOn ? 'On' : 'Off'})</Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Select Dropdown</CardTitle></CardHeader>
          <CardContent>
            <Select defaultValue="ny">
              <SelectTrigger>
                <SelectValue placeholder="Select a city" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ny">New York</SelectItem>
                <SelectItem value="rm">Rome</SelectItem>
                <SelectItem value="ldn">London</SelectItem>
                <SelectItem value="prs">Paris</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InputDemo;
