import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User } from "lucide-react";

type Mode = "dnevna" | "svirka" | null;

const Reservation: React.FC = () => {
	const [mode, setMode] = useState<Mode>(null);
	const [open, setOpen] = useState(false);
	const [bend, setBend] = useState(0); // -1 .. 1
	const wrapRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const el = wrapRef.current;
		if (!el) return;
		const onMove = (e: MouseEvent) => {
			const rect = el.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const delta = (e.clientX - cx) / (rect.width / 2);
			setBend(Math.max(-1, Math.min(1, delta)));
		};
		const onLeave = () => setBend(0);
		el.addEventListener("mousemove", onMove);
		el.addEventListener("mouseleave", onLeave);
		return () => {
			el.removeEventListener("mousemove", onMove);
			el.removeEventListener("mouseleave", onLeave);
		};
	}, []);

	useEffect(() => {
		const el = wrapRef.current;
		if (!el) return;
		const onTouch = (e: TouchEvent) => {
			const t = e.touches[0];
			const rect = el.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const delta = (t.clientX - cx) / (rect.width / 2);
			setBend(Math.max(-1, Math.min(1, delta)));
		};
		el.addEventListener("touchmove", onTouch);
		el.addEventListener("touchend", () => setBend(0));
		return () => {
			el.removeEventListener("touchmove", onTouch);
			el.removeEventListener("touchend", () => setBend(0));
		};
	}, []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setOpen(false);
				setMode(null);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	useEffect(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);

	const openMode = (m: Mode) => {
		setMode(m);
		setOpen(true);
	};

	const vPath = (b: number) => {
		const c = Math.round(60 * b);
		return `M80 0 C ${80 + c} 250 ${80 - c} 750 80 1000`;
	};

	const hPath = (b: number) => {
		const c = Math.round(30 * b);
		return `M0 50 C 250 ${50 + c} 750 ${50 - c} 1000 50`;
	};

	return (
		<div ref={wrapRef} className="py-12 lg:py-16">
			<div className="container mx-auto px-6 lg:px-12">
				<div className="relative bg-[#1a0f0a] rounded-2xl overflow-hidden border border-[#2b1a17] shadow-2xl">

					<div className="grid grid-cols-1 lg:grid-cols-2">
						<motion.div layoutId={mode === "dnevna" && open ? "selector-dnevna" : undefined} className="p-8 lg:p-14 flex items-center justify-center">
							<motion.button onClick={() => openMode("dnevna")} whileHover={{ scale: 1.02 }} className="w-full h-48 lg:h-56 rounded-xl border border-[#3a241f] bg-gradient-to-b from-[#24140f] to-transparent px-6 py-6 text-left lg:text-center">
								<div className="text-[#d4af37] font-display text-2xl lg:text-3xl">Dnevna Rezervacija</div>
								<div className="text-muted-foreground text-sm mt-2">Rezervacije za doručak, ručak i večeru</div>
							</motion.button>
						</motion.div>

						<motion.div layoutId={mode === "svirka" && open ? "selector-svirka" : undefined} className="p-8 lg:p-14 flex items-center justify-center">
							<motion.button onClick={() => openMode("svirka")} whileHover={{ scale: 1.02 }} className="w-full h-48 lg:h-56 rounded-xl border border-[#3a241f] bg-gradient-to-b from-[#24140f] to-transparent px-6 py-6 text-left lg:text-center">
								<div className="text-[#d4af37] font-display text-2xl lg:text-3xl">Rezervacija za Svirku</div>
								<div className="text-muted-foreground text-sm mt-2">Specijalne rezervacije za događaje i svirke</div>
							</motion.button>
						</motion.div>
					</div>

					<div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none">
						<svg width="160" height="100%" viewBox="0 0 160 1000" preserveAspectRatio="none" className="h-full">
							<motion.path d={vPath(bend)} stroke="#d4af37" strokeWidth={1.4} fill="none" strokeLinecap="round" animate={{ d: vPath(bend) }} transition={{ type: "spring", stiffness: 120, damping: 18 }} style={{ strokeOpacity: 0.95 }} />
						</svg>
					</div>

					<div className="lg:hidden absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none">
						<svg width="100%" height="120" viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full">
							<motion.path d={hPath(bend)} stroke="#d4af37" strokeWidth={2} fill="none" animate={{ d: hPath(bend) }} transition={{ type: "spring", stiffness: 120, damping: 18 }} style={{ strokeOpacity: 0.95 }} />
						</svg>
					</div>

					<AnimatePresence>
						{open && mode && (
							<motion.div className="fixed inset-0 z-50 flex items-center justify-center">
								<motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }} onClick={() => { setOpen(false); setMode(null); }} />

								<motion.div layoutId={`selector-${mode}`} initial={{ scale: 0.98, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.98, opacity: 0, y: 20 }} transition={{ duration: 0.45 }} className="relative w-full max-w-3xl mx-4 bg-[#1a0f0a] border border-[#3a241f] rounded-2xl p-6 lg:p-10 z-10">
									<div className="flex items-center justify-between mb-6">
										<div>
											<h3 className="text-[#d4af37] font-display text-2xl">Rezerviši — {mode === "dnevna" ? "Dnevna" : "Svirka"}</h3>
											<p className="text-muted-foreground text-sm">Molimo popunite podatke za potvrdu rezervacije</p>
										</div>
										<button onClick={() => { setOpen(false); setMode(null); }} className="text-muted-foreground hover:text-[#d4af37]">✕</button>
									</div>

									<form className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-white">
										<div>
											<label className="text-xs text-muted-foreground flex items-center gap-2 mb-2"><User size={14} /> Ime</label>
											<input className="w-full bg-transparent border border-[#3a241f] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30" />
										</div>
										<div>
											<label className="text-xs text-muted-foreground flex items-center gap-2 mb-2"><User size={14} /> Prezime</label>
											<input className="w-full bg-transparent border border-[#3a241f] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30" />
										</div>

										<div>
											<label className="text-xs text-muted-foreground flex items-center gap-2 mb-2"><Calendar size={14} /> Datum</label>
											<input type="date" className="w-full bg-transparent border border-[#3a241f] rounded px-3 py-2" />
										</div>
										<div>
											<label className="text-xs text-muted-foreground flex items-center gap-2 mb-2"><Clock size={14} /> Vreme</label>
											<input type="time" className="w-full bg-transparent border border-[#3a241f] rounded px-3 py-2" />
										</div>

										<div className="lg:col-span-2 flex justify-end">
											<button type="submit" className="px-6 py-3 rounded bg-gradient-to-r from-[#d4af37] to-[#f5d88a] text-[#1a0f0a] font-semibold shadow-md hover:shadow-lg">Potvrdi rezervaciju</button>
										</div>
									</form>
								</motion.div>
							</motion.div>
						)}
					</AnimatePresence>

				</div>
			</div>
		</div>
	);
};

export default Reservation;

