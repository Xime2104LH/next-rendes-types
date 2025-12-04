import Image from 'next/image'
import ImageQuick from '@/public/ImageQuick.png'

export const QuickTour = ()  => {
    return (
        <section className="bg-[#e4f0d3]">
            <div className="max-w-4xl mx-auto text-center py-10">
                <h1 className="text-3xl text-[#17494c] font-bold mb-8">Take a Quick Tour</h1>
                <p className="text-[#17494c]">The best way to learn about Zendesk is to experience it like a customer. See for yourself how Zendesk makes customer experience easy.</p>
                <Image className="mx-auto my-10" src={ImageQuick} alt="Quick Tour" width={500} height={500}></Image>
            </div>
        </section>

    )
}