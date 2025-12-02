import Image from "next/image";

export default function Dashboard() {
  return (
    <div className="justify-center items-center h-screen w-full flex bg-background text-foreground">
      <div className="flex flex-col items-center gap-8">
        <Image src="/boble.svg" alt="boble logo" width={54} height={57} />
        <div className="flex flex-col gap-4 text-center">
          <h1 className="text-4xl font-medium text-[#F2F2F2]">
            Welcome to Dashboard
          </h1>
          <p className="text-[#9A9A9A] text-lg">
            Your account has been successfully created!
          </p>
        </div>
      </div>
    </div>
  );
}
