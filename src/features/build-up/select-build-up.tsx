import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"

const SelectBuildUp = ({buildUps}: {buildUps: {title: string}[]}) => {
    return (
        <div>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Select a build up" />
                </SelectTrigger>
                <SelectContent>
                    {buildUps.map((buildUp) => (
                        <SelectItem key={buildUp.title} value={buildUp.title}>{buildUp.title}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export {SelectBuildUp}