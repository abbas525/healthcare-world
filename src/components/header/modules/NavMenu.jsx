
import { Image } from 'primereact/image';
import { Menubar } from 'primereact/menubar';
import { Link } from 'react-router-dom';

const NavMenu = () => {
    const items = [
        {
            label: 'Home',
            url: '/',
            icon: () => (
                <img
                    src='/images/icons/home.svg'
                    alt="Home"
                    className='mb-1.5'
                />
            )
        },
        {
            label: 'Exhibition',
            icon: () => (
                <img
                    src='/images/icons/webinar.svg'
                    alt="Exhibition"
                    className='mb-1.5'
                />
            )
        },
        {
            label: 'Forum',
            url: '/forum',
            icon: () => (
                <img
                    src='/images/icons/forum.svg'
                    alt="Forum"
                    className='mb-1.5'
                />
            )
            
        },
        {
            label: 'Friends',
            url: '/friends',
            icon: () => (
                <img
                    src='/images/icons/friends.svg'
                    alt="Friends"
                    className='mb-1.5'
                />
            )
        },
        {
            label: 'Notification',
            url: '/notifications',
            icon: () => (
                <img
                    src='/images/icons/notification.svg'
                    alt="Notification"
                    className='mb-1.5'
                />
            ),
            command: (event) => {
                console.log('clicked');
                
            }
            
            
        },
        {
            label: 'Message',
            url:'/messages',
            icon: () => (
                <img
                    src='/images/icons/message.svg'
                    alt="Message"
                    className='mb-1.5'
                />
            )
        }
    ];
    return ( 
        <Menubar model={items} className='bg-white border-none !py-0'
        pt={{
            action:{className:"flex-col text-[13px] items-center !px-3 !py-4"},
            icon: {className:"text-[18px] !mr-0 mb-[8px]"},
            menuitem: {className:"hover:bg-transparent"},
            content:{className:'border-b-2 border-transparent hover:border-b-2 hover:border-primary active:border-b-2 active:border-primary'}
        }}
        />
     );
}
 
export default NavMenu;