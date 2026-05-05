export function TitleSection({ subtitle, title }) {
    return (
        <div className="px-3 desktop:px-0 mb-8 desktop:mb-14 space-y-1">
            <span className="text-sm desktop:text-xl text-white/70">{subtitle}</span>
            <h2 className="font-semibold text-3xl desktop:text-5xl/tight font-poppins">{title}</h2>
        </div>
    )
}