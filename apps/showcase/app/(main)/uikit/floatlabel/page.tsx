'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Input, Textarea } from '@nack/theme-next-pelagic';

const FloatLabelField = ({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) => (
  <div className="relative">
    <Input
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder=" "
      className="peer h-11 pt-4"
    />
    <label
      htmlFor={id}
      className="pointer-events-none absolute top-1.5 left-3 text-[11px] font-medium text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-primary"
    >
      {label}
    </label>
  </div>
);

const FloatLabelDemo = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <Card>
      <CardHeader><CardTitle>Float Label (Tailwind Peer Pattern)</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <FloatLabelField id="fl-name" label="Username" value={name} onChange={setName} />
        <FloatLabelField id="fl-email" label="Email Address" value={email} onChange={setEmail} />
        <FloatLabelField id="fl-phone" label="Phone Number" value={phone} onChange={setPhone} />
        <div className="relative md:col-span-3">
          <Textarea
            id="fl-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder=" "
            className="peer pt-5"
            rows={3}
          />
          <label
            htmlFor="fl-notes"
            className="pointer-events-none absolute top-1.5 left-3 text-[11px] font-medium text-muted-foreground transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-primary"
          >
            Notes
          </label>
        </div>
      </CardContent>
    </Card>
  );
};

export default FloatLabelDemo;
