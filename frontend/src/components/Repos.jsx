import Repo from "./Repo";

const Repos = ({ repos = [], alwaysFullWidth = false }) => {
  return (
    <div className={`${alwaysFullWidth ? "w-full" : "lg:w-2/3 w-full"} bg-glass rounded-lg px-8 py-6`}>
      {repos.length > 0 ? (
        <ol className="relative border-s border-gray-200 dark:border-gray-700">
          {repos.map((repo) => (
            <Repo key={repo.id} repo={repo} />
          ))}
        </ol>
      ) : (
        <p className="text-center text-gray-400">No repositories found.</p>
      )}
    </div>
  )
}

export default Repos