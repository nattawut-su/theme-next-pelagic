'use client';

import React, { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  toast,
} from '@nack/theme-next-pelagic';

const FormLayoutDemo = () => {
  const [stateVal, setStateVal] = useState('Arizona');

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>Vertical Form</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="v-name">Name</Label>
              <Input id="v-name" placeholder="Enter name" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="v-email">Email</Label>
              <Input id="v-email" type="email" placeholder="Enter email" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="v-age">Age</Label>
              <Input id="v-age" type="number" placeholder="Enter age" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Vertical Grid</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="vg-name">Name</Label>
              <Input id="vg-name" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="vg-email">Email</Label>
              <Input id="vg-email" type="email" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
        <Card>
          <CardHeader><CardTitle>Horizontal Form</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-12 items-center gap-2">
              <Label htmlFor="h-name" className="col-span-3">Name</Label>
              <Input id="h-name" className="col-span-9" />
            </div>
            <div className="grid grid-cols-12 items-center gap-2">
              <Label htmlFor="h-email" className="col-span-3">Email</Label>
              <Input id="h-email" type="email" className="col-span-9" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Inline Form</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Input placeholder="Firstname" className="w-40" />
            <Input placeholder="Lastname" className="w-40" />
            <Button onClick={() => toast.success('Submitted!')}>Submit</Button>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-12">
        <Card>
          <CardHeader><CardTitle>Advanced Form</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 grid gap-1.5">
              <Label htmlFor="adv-first">Firstname</Label>
              <Input id="adv-first" />
            </div>
            <div className="col-span-12 md:col-span-6 grid gap-1.5">
              <Label htmlFor="adv-last">Lastname</Label>
              <Input id="adv-last" />
            </div>
            <div className="col-span-12 grid gap-1.5">
              <Label htmlFor="adv-addr">Address</Label>
              <Textarea id="adv-addr" rows={3} />
            </div>
            <div className="col-span-12 md:col-span-6 grid gap-1.5">
              <Label htmlFor="adv-city">City</Label>
              <Input id="adv-city" />
            </div>
            <div className="col-span-12 md:col-span-3 grid gap-1.5">
              <Label>State</Label>
              <Select value={stateVal} onValueChange={setStateVal}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Arizona">Arizona</SelectItem>
                  <SelectItem value="California">California</SelectItem>
                  <SelectItem value="Florida">Florida</SelectItem>
                  <SelectItem value="New York">New York</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-12 md:col-span-3 grid gap-1.5">
              <Label htmlFor="adv-zip">Zip</Label>
              <Input id="adv-zip" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FormLayoutDemo;
