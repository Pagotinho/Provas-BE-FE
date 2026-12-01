import { usePerson } from "../hooks/usePerson"
import Card from "../cards";

export default function PeoplePage() {
    const { data: person } = usePerson();

    console.log(person)

    return(
        <div className="grid grid-cols-4 gap-8 p-8">
            {person?.map((person, index) => (
                <Card 
                    number={index + 1}
                    name={person.name}
                    height={person.height}
                    gender={person.gender}
                    key={index}
                />
            ))}
        </div>
    )
}