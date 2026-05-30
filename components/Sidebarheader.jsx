import { SiOpenaigym } from 'react-icons/si'
import ThemeToggle from './ThemeToggle'

const SidebarHeader = () => {
    return (
        <div className="flex gap-4 px-4 mb-4">
            <SiOpenaigym className='w-10 h-10 text-primary' />
            <h1 className="text-2xl font-bold tracking-tight">GPT tours</h1>
            <ThemeToggle />
        </div>
    )
}

export default SidebarHeader