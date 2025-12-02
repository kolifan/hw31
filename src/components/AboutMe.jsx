import {base_url, period_month, heroFields} from "../utils/constants.js";
import {useEffect, useState} from "react";

const AboutMe = () => {
    const [hero, setHero] = useState(() => JSON.parse(localStorage.getItem("hero")));
    useEffect(() => {
        if (!hero || ((Date.now() - hero.timestamp) > period_month)) {
            fetch(`${base_url}/v1/peoples/1`)
                .then(response => response.json())
                .then(data => {
                    const info = {
                        name: data.name,
                        gender: data.gender,
                        birth_year: data.birth_year,
                        height: data.height,
                        mass: data.mass,
                        hair_color: data.hair_color,
                        skin_color: data.skin_color,
                        eye_color: data.eye_color
                    }
                    const heroData = {...info, timestamp: Date.now()};
                    setHero(heroData);
                    localStorage.setItem("hero", JSON.stringify(heroData));
                })
        }
    }, [hero])

    return (
        <>
            {(hero) &&
                <div className='text-2xl leading-relaxed text-justify ml-5'>
                    <table>
                        <tbody>
                        {heroFields.map(({ key, label }) => (
                            <tr key={key}>
                                <th className="text-2xl font-bold">{label}</th>
                                <td>&nbsp;</td>
                                <td>{hero[key]}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            }
        </>
    );
};

export default AboutMe;