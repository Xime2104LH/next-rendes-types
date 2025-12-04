/* eslint-disable @next/next/no-img-element */
import { CharacterSingle } from "@/models/SingleCharacter.model"
import { notFound } from "next/navigation"


interface IPropsSingleCharacter {
    params: Promise<{ id: string }>
}

const getCharacterById = async ({id}:{ id: string}) => {
    const request = await fetch(`https://dragonball-api.com/api/characters/${id}`)
    const data: CharacterSingle = await request.json()

    return data
}

const SingleCharacterById = async ({ params }: IPropsSingleCharacter) => {
    const { id } = await params
    
    if (!id) {
        return notFound()
    }

    const character = await getCharacterById({ id: id })
    return (
        <div >
            <header className="bg-slate-900 text-white p-5 text-center">
                <h1>Dragon Ball Characters</h1>
            </header>
            <main className="max-w-4xl mx-auto t py-5">
                <section className="flex justify-between items-start">
                    <div className="w-1/3">
                        <img src={character.image} alt={character.name} className="h-60" />
                    </div>
                    <div className="w-2/3">
                        <h2 className="font-bold text-xl">{character.name}
                            <span className="font-normal text-gray-500 text-xs"> {character.race}</span>
                        </h2>
                        <p>{character.description}</p>
                    </div>
                </section>
                <section>
                    { 
                        character.transformations.length == 0 ? (
                            <p>Este personaje no tiene transformaciones</p>
                        ) : (
                            <div className="flex gap-5 flex-wrap mt-10 text-center" >
                                {
                                    character.transformations.map((transformation)=>(
                                        <div key={transformation.id} className="bg-slate-100 rounded p-5" >
                                            <img src={transformation.image} alt={transformation.name} className="h-40" />
                                            <h4>
                                                {
                                                    transformation.name
                                                }
                                            </h4>
                                        </div>
                                    ))
                                }
                            </div>
                        )   
                    }

                </section>
            </main>
        </div>
    )
}

export default SingleCharacterById