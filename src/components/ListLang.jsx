import { useState, useEffect } from "react"

function ListLang({languages}) {

    const [activeLang, setActiveLang] = useState(languages[0])

    return (
        <div>
            <ul>
                {languages.map((linguaggio, i) => (
                    <li key={linguaggio.id}>
                        <button className="btn-lng" onClick={()=>setActiveLang(linguaggio)}> {linguaggio.title} </button>
                    </li>
                ))}
            </ul>

            <div className="card">
                <h2>{activeLang.title}</h2>
                <p>{activeLang.description}</p>
            </div>
        </div>
    )
}

export default ListLang
