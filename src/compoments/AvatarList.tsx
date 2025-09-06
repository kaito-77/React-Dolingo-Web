import Image from "next/image"

export type Avatar = {
    name: string;
    file: string;
};

const AvatarList = ({avatarsData, avatarName, setAvatarName, setAvatarUrl} : {
    avatarsData: readonly Avatar[],
    avatarName: string,
    setAvatarName: React.Dispatch<React.SetStateAction<string>>,
    setAvatarUrl: React.Dispatch<React.SetStateAction<string>>
}) => {      // avatarsData用到utils资源
    const chooseFile = avatarsData.some(avatar => avatar.name === "icon")
    return (
        <div className="p-3">
            <h3 className="mb-5 text-2xl font-bold text-gray-600">{chooseFile ? "Avatar" : "Decoration"}</h3>
            <div className="flex border-t-2 border-gray-300 py-5"></div>
            <div className="gap-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                {
                    avatarsData.map((avatar) => {     // 能直接执行两次，果然人应该敢写...
                        return (
                            <button                                 // 是用button来选择图像我理解，图像的展示呢？在button内部创建image
                                key={avatar.name}
                                type="button"
                                className={["flex justify-center items-center rounded-xl border-2 w-full aspect-square", avatar.name.toLowerCase() === avatarName ? "border-blue-400 bg-blue-100" : "border-gray-300"].join(" ")}
                                onClick={() => {
                                    if(avatar.name.toLowerCase() === avatarName && chooseFile === false) {
                                        setAvatarName("")
                                        setAvatarUrl("")
                                        return
                                    }
                                    setAvatarName(avatar.name.toLowerCase())
                                    setAvatarUrl(`/${chooseFile ? "avatars" : "decorations"}/${avatar.file}`)   // 从public里找
                                    // for(const el of document.querySelectorAll("button.avatar-preset.border-primary")) {
                                    //     el.classList.remove("border-primary")   // 是基础的全查、全清。而且直接在定义内部写也能执行,但是应该有不需要查询的写法
                                    // }
                                    // e.target.classList.add("border-primary")
                                }}
                            >
                                <Image 
                                    src={`/${chooseFile ? "avatars" : "decorations"}/${avatar.file}`}
                                    className="rounded-full pointer-events-none"
                                    alt="avatars"
                                    width={70}
                                    height={70}
                                    loading="lazy"
                                    unoptimized
                                />
                            
                            </button>
                        )
                    })
                }
            </div>

        </div>
    )
}

export default AvatarList