"use client";

import React from 'react';
import { Github, Mail } from 'lucide-react';

export default function Footer() {
	return (
		<footer className="w-full border-t border-border mt-24">
			<div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
				<p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Jovanka Wilyam. All rights reserved.</p>
				<div className="flex items-center gap-4">
					<a href="https://github.com/jovankawilyam" aria-label="GitHub" className="p-2 rounded-full hover:bg-muted transition-colors">
						<Github className="w-5 h-5" />
					</a>
					<a href="mailto:jovankamuzaki1@gmail.com" aria-label="Email" className="p-2 rounded-full hover:bg-muted transition-colors">
						<Mail className="w-5 h-5" />
					</a>
				</div>
			</div>
		</footer>
	);
}



