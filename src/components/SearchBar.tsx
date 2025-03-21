"use client"
import Image from 'next/image';
import { useRouter } from 'next/navigation';


function SearchBar() {
    const router = useRouter();
    const handleSearch = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        if(name) {
            router.push(`/list?name=${name}`);
        }
    }
  return (
    <form className="flex ic justify-between gap-4 bg-gray-100 p-2 rounded-sm flex-1 " onSubmit={handleSearch}>
        <input
            name='name'
            className='flex-1 bg-transparent focus:outline-none' 
            type="text"
            placeholder="Search"
        />
        <button className="cursor-pointer">
            <Image src="/search.png" alt="search" width={16} height={16} />
        </button>
    </form>
  )
}

export default SearchBar