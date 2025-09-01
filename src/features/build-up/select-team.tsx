import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"

const SelectTeam = ({teams}: {teams: string[]}) => {
    return (
        <div>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Select a team" />
                </SelectTrigger>
                <SelectContent>
                    {teams.map((team) => (
                        <SelectItem key={team} value={team}>{team}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export {SelectTeam}