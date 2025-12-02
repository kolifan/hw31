import {useEffect, useState} from "react";
import {base_url, period_month} from "../utils/constants.js";

const Contact = () => {
    const [planets, setPlanets] = useState(() => JSON.parse(localStorage.getItem('planets')));

    useEffect(() => {
        if (!planets || ((Date.now() - planets.time) > period_month)) {
            fetch(`${base_url}/v1/planets`)
                .then(response => response.json())
                .then(data => {
                    const items = data.map(item => item.name);
                    const planetsData = { items, time: Date.now() };
                    setPlanets(planetsData);
                    localStorage.setItem('planets', JSON.stringify(planetsData));
                });
        }
    }, [planets])

    return (
        <form className="bg-gray-100 p-5 rounded-md" onSubmit={e => {
            e.preventDefault();
        }}>
            <label className="block w-full mb-4 text-sm font-medium text-red-700/50">First Name
                <input className="mt-1 mb-4 w-full p-3 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label className="block w-full mb-4 text-sm font-medium text-red-700/50">Last Name
                <input className="mt-1 mb-4 w-full p-3 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label className="block w-full mb-4 text-sm font-medium text-red-700/50">Planet
                <select className="mt-1 mb-4 w-full p-3 border border-gray-300 rounded bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" name="planet">
                    {planets && Array.isArray(planets.items) ? planets.items.map(item => (<option value={item} key={item}>{item}</option>)) : <option disabled>wait a moment...</option>}
                </select>
            </label>

            <label className="block w-full mb-4 text-sm font-medium text-red-700/50">Subject
                <textarea className="mt-1 mb-4 w-full h-52 p-3 border border-gray-300 rounded resize-y outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" name="subject" placeholder="Write something.."></textarea>
            </label>
            <button className="bg-emerald-600 text-white px-5 py-3 rounded cursor-pointer hover:bg-emerald-700" type="submit">Submit</button>
        </form>
    )
}

export default Contact;