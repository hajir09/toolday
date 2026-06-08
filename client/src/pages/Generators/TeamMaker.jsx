import { useState } from 'react';
import { Users, Shuffle, Plus, Trash2 } from 'lucide-react';

// Fisher-Yates Shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function splitIntoTeams(members, teamCount) {
  const shuffled = shuffle(members);
  const teams = Array.from({ length: teamCount }, () => []);
  shuffled.forEach((m, i) => {
    teams[i % teamCount].push(m);
  });
  return teams;
}

const COLORS = ['bg-blue-50 border-blue-200', 'bg-green-50 border-green-200', 'bg-purple-50 border-purple-200', 'bg-orange-50 border-orange-200', 'bg-pink-50 border-pink-200', 'bg-teal-50 border-teal-200', 'bg-red-50 border-red-200', 'bg-yellow-50 border-yellow-200'];

export default function TeamMaker() {
  const [names, setNames] = useState(['']);
  const [teamCount, setTeamCount] = useState(2);
  const [teams, setTeams] = useState([]);

  const addName = () => setNames([...names, '']);
  const removeName = (i) => setNames(names.filter((_, idx) => idx !== i));
  const updateName = (i, val) => { const n = [...names]; n[i] = val; setNames(n); };

  const makeTeams = () => {
    const validNames = names.filter(n => n.trim());
    if (validNames.length < teamCount) {
      alert('Jumlah anggota harus lebih dari jumlah tim!');
      return;
    }
    setTeams(splitIntoTeams(validNames, teamCount));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2 text-gray-800">Buat Tim</h1>
      <p className="text-gray-500 mb-6">Bagi nama-nama menjadi tim secara acak menggunakan algoritma Fisher-Yates Shuffle.</p>

      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600 mb-2 block">Jumlah Tim</label>
          <input type="number" min="2" max="20" value={teamCount} onChange={(e) => setTeamCount(Math.max(2, Number(e.target.value)))} className="w-32 p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-600">Nama Anggota</label>
          {names.map((name, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="text" value={name} onChange={(e) => updateName(i, e.target.value)} placeholder={`Nama #${i + 1}`} className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />
              {names.length > 1 && <button onClick={() => removeName(i)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>}
            </div>
          ))}
          <button onClick={addName} className="text-sm text-tech-blue flex items-center gap-1 hover:underline"><Plus size={16} /> Tambah Nama</button>
        </div>

        <button onClick={makeTeams} className="w-full bg-tech-blue text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2">
          <Shuffle size={20} /> Acak & Buat Tim
        </button>

        {teams.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {teams.map((team, i) => (
              <div key={i} className={`p-4 rounded-xl border ${COLORS[i % COLORS.length]}`}>
                <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-2"><Users size={18} /> Tim {i + 1}</h3>
                <ul className="space-y-1">
                  {team.map((member, j) => (
                    <li key={j} className="text-sm text-gray-700 bg-white px-3 py-1.5 rounded-lg">{member}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
