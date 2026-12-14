import { EDITOR } from "@/lib/editorial";

/** "Edited by @rupturereports" byline, linked to the brand X account. */
export default function Byline({ className = "" }: { className?: string }) {
  return (
    <span className={className} data-byline>
      Edited by{" "}
      <a href={EDITOR.url} rel="author noopener" target="_blank" className="text-teal underline underline-offset-2 hover:no-underline">
        {EDITOR.handle}
      </a>
    </span>
  );
}
