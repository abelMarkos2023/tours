import Sidebar from '@/components/Sidebar'
import {FaBarsStaggered} from 'react-icons/fa6'

export default function DashboardLayout({children}){

    return (
    <div className="drawer lg:drawer-open">
        <input type="checkbox" name="" id="my-drawer-2" className="drawer-toggle" />
        <div className="drawer-content">
            <label htmlFor="my-drawer-2" className="drawer-button fixed top-4 right-4 lg:hidden">
                <FaBarsStaggered />
            </label>
            <div className="bg-base-200 px-8 py-12 min-h-screen">
                {children}
            </div>
        </div>

        <div className="drawer-side">
            <label htmlFor="my-drawer-2" aria-label='close sidebar' className='drawer-overlay'></label>
            <Sidebar />
        </div>
    </div>
    )
}