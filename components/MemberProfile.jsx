import { UserButton } from "@clerk/nextjs"
import { currentUser } from '@clerk/nextjs/server'

const MemberProfile = async () => {

    const user = await currentUser()
    return (
        <div className="flex px-4 items-center gap-2">
            <UserButton afterSignoutUrl = '/' />
            <p className="text-md">
                {
                    user.emailAddresses[0].emailAddress
                }
            </p>
        </div>
    )
}

export default MemberProfile