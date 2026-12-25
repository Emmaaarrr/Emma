import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF7E4] via-cream to-[#FFF4E8] px-4 py-8 sm:py-12 flex items-center justify-center">
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[2rem] border-2 border-outline bg-white shadow-[0_14px_40px_-14px_rgba(93,71,48,0.16)]">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-meadow sm:aspect-[21/10]">
          <img
            src="/src/assets/images/farm_kitchen_banner_1798194794058.jpg"
            alt="บ้านฟาร์มน้อยพาสเทลพร้อมแปลงผักและหน้าร้านอาหารน่ารัก"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-12 sm:p-8">
          <div className="flex justify-center sm:col-span-4">
            <img
              src="/src/assets/images/cute_farmer_mascot_1798194793978.jpg"
              alt="น้องกระต่ายเชฟชาวสวน"
              referrerPolicy="no-referrer"
              className="h-36 w-36 rounded-3xl border-2 border-outline object-cover animate-bob sm:h-44 sm:w-44"
            />
          </div>

          <div className="text-center sm:col-span-8 sm:text-left">
            <p className="text-xs font-medium text-leaf">
              เกมจำลองทำฟาร์ม &amp; ร้านอาหาร · เล่นฟรีบนเบราว์เซอร์
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-cocoa sm:text-4xl">
              Little Farm &amp; Kitchen
            </h1>
            <p className="mt-1 text-lg font-medium text-berry">
              ฟาร์มสุขสันต์ ครัวแสนอร่อย
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-muted sm:text-base">
              ปลูกผักสด รดน้ำ เก็บเกี่ยววัตถุดิบ นำมาปรุงอาหารจานโปรด เสิร์ฟลูกค้าสุดน่ารัก
              รับเหรียญไปขยายฟาร์ม แต่งร้าน และปลดล็อกเมนูใหม่ ๆ แบบผ่อนคลาย
            </p>

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-leaf px-8 text-base font-semibold text-white shadow-[0_4px_0_#2F7A48] transition-all hover:bg-leaf-hover active:translate-y-[2px] active:shadow-[0_2px_0_#2F7A48] sm:w-auto cursor-pointer"
              >
                <span>เริ่มปลูกผักเลย!</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-xs text-cocoa-muted">
                ไม่ต้องสมัครสมาชิก · บันทึกอัตโนมัติในเครื่อง
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
