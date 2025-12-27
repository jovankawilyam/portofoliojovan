'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Pesan terkirim! Saya akan membalas segera.');
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 bg-gradient-to-tr from-background via-primary/5 to-secondary/5">
  <div className="max-w-7xl mx-auto site-container">

        <div className="text-center mb-16">
          <p className="text-lg font-semibold text-primary mb-2">KONTAK</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            Tertarik berkolaborasi? Mari berbicara tentang proyek Anda berikutnya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">Get in Touch</h3>
              <p className="text-slate-200 mb-8">
                Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang untuk menjadi bagian dari visi Anda.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-slate-200">jovankamuzaki1@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-slate-200">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-slate-200">Bogor, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="rounded-2xl shadow-2xl p-0 overflow-hidden">
            <CardHeader>
                <CardTitle className="text-white">Send Message</CardTitle>
                <CardDescription className="text-slate-200">Isi form berikut dan saya akan membalas pesan Anda secepatnya.</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Nama Lengkap" required />
                  <Input type="email" placeholder="Email" required />
                </div>

                <Input placeholder="Subject" required />
                
                <Textarea placeholder="Pesan Anda..." rows={5} required />

                <Button type="submit" className="w-full gap-2 bg-linear-to-r from-primary to-primary/80 shadow-md hover:shadow-primary/40">
                  <Send className="w-4 h-4" /> Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground">© by Jovankawilyamm {new Date().getFullYear()}</p>

        </div>
      </div>
    </section>
  );
}
