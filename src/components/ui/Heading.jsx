function Heading({
    title,
    subtitle,
}) {
    return (
        <div className="text-center">

            <h2 className="text-5xl font-black tracking-tight">

                {title}

            </h2>

            {subtitle && (

                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">

                    {subtitle}

                </p>

            )}

        </div>
    );
}

export default Heading;