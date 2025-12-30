import { GitHubUser } from '../types';

interface ProfileCardProps {
  user: GitHubUser;
}

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
      <div className="flex items-start gap-6">
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          className="w-24 h-24 rounded-full border-4 border-blue-100"
        />
        
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-800">
            {user.name || user.login}
          </h2>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            @{user.login}
          </a>
          
          {user.bio && (
            <p className="mt-3 text-gray-600">{user.bio}</p>
          )}
          
          <div className="flex gap-6 mt-4 text-sm text-gray-600">
            <div>
              <span className="font-semibold text-gray-800">{user.public_repos}</span> repositories
            </div>
            <div>
              <span className="font-semibold text-gray-800">{user.followers}</span> followers
            </div>
            <div>
              <span className="font-semibold text-gray-800">{user.following}</span> following
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
