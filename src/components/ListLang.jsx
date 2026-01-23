import { useState} from "react"

function ListLang({languages}) {

    const [activeLang, setActiveLang] = useState(languages[0])

    return (
        <div className="text-center mt-5">
            <ul className="list-unstyled d-flex flex-row justify-content-center gap-2 mb-4" >
                {languages.map((linguaggio, i) => (
                    <li key={linguaggio.id}>
                        <button className="btn-lng" onClick={()=>setActiveLang(linguaggio)}> {linguaggio.title} </button>
                    </li>
                ))}
            </ul>

            <div className="card p-3 mx-auto">
                <h2>{activeLang.title}</h2>
                <p>{activeLang.description}</p>
            </div>
        </div>
    )
}

export default ListLang
