import { useState, useMemo } from 'react';
import { Personnel, departments, positions } from './personnel-data';
import { Search, Filter, Plus, Edit, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';

interface PersonnelListProps {
  personnel: Personnel[];
  onEdit: (person: Personnel) => void;
  onDelete: (id: number) => void;
  onAdd: () => void;
}

// Helper function to format date to DD/MM/YYYY
function formatDateToDDMMYYYY(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.toString().split('-');
  if (!day || !month || !year) return String(dateStr);
  return `${day}/${month}/${year}`;
}

export function PersonnelList({ personnel, onEdit, onDelete, onAdd }: PersonnelListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterPosition, setFilterPosition] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const filteredPersonnel = useMemo(() => {
    return personnel.filter(person => {
      const matchesSearch = searchTerm === '' ||
        person.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (person.department ?? '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment = filterDepartment === '' || (person.department ?? '') === filterDepartment;
      const matchesPosition = filterPosition === '' || (person.position ?? '') === filterPosition;
      const matchesStatus = filterStatus === '' || person.status === filterStatus;

      return matchesSearch && matchesDepartment && matchesPosition && matchesStatus;
    });
  }, [personnel, searchTerm, filterDepartment, filterPosition, filterStatus]);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <div className="border-l-4 border-primary pl-6 mb-6">
            <h1 className="text-6xl tracking-tight mb-2">Personnel Directory</h1>
            <p className="text-muted-foreground text-lg">{filteredPersonnel.length} of {personnel.length} records</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <button
              onClick={onAdd}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Personnel
            </button>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="px-4 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Positions</option>
              {positions.map(pos => (
                <option key={pos} value={pos}>{pos}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>

            {(searchTerm || filterDepartment || filterPosition || filterStatus) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterDepartment('');
                  setFilterPosition('');
                  setFilterStatus('');
                }}
                className="text-sm text-primary hover:underline"
              >
                Clear all filters
              </button>
            )}

            <div className="ml-auto flex gap-2">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${viewMode === 'table' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${viewMode === 'cards' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
              >
                Cards
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'table' ? (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead className="bg-muted/50 border-b-2 border-primary">
                  <tr>
                    <th className="px-3 py-3 text-left font-display text-base w-[18%]">Name</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[15%]">Department</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[14%]">Position</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[10%]">Type</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[9%]">Status</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[10%]">Hire Date</th>
                    <th className="px-3 py-3 text-left font-display text-base w-[16%]">Contact</th>
                    <th className="px-3 py-3 text-right font-display text-base w-[8%]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredPersonnel.map((person, idx) => (
                    <tr
                      key={person.id}
                      className="hover:bg-muted/30 transition-colors group"
                      style={{
                        animation: `fadeIn 0.3s ease-out ${idx * 0.02}s both`
                      }}
                    >
                      <td className="px-3 py-3">
                        <div className="font-medium truncate">
                          {person.firstName} {person.lastName}
                        </div>
                        <div className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-0.5 font-mono truncate" title={person.id}>
                          ID: {person.id}
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="text-sm truncate">{person.department}</div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="text-sm truncate">{person.position}</div>
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center px-2 py-1 bg-muted rounded-full text-xs whitespace-nowrap">
                          {person.employmentType}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={person.status} />
                      </td>
                      <td className="px-3 py-3">
                        <div className="text-sm text-muted-foreground whitespace-nowrap">
                          {formatDateToDDMMYYYY(person.hireDate)}
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Mail className="w-3 h-3 shrink-0" />
                            <span className="truncate">{person.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Phone className="w-3 h-3 shrink-0" />
                            <span className="truncate">{person.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => onEdit(person)}
                            className="p-1.5 hover:bg-secondary/20 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 text-secondary" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete ${person.firstName} ${person.lastName}?`)) {
                                onDelete(person.id);
                              }
                            }}
                            className="p-1.5 hover:bg-destructive/20 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPersonnel.map((person, idx) => (
              <div
                key={person.id}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all group"
                style={{
                  animation: `fadeIn 0.3s ease-out ${idx * 0.02}s both`
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-2xl mb-1">
                      {person.firstName} {person.lastName}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      ID: {person.id}
                    </p>
                  </div>
                  <StatusBadge status={person.status} />
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Department</div>
                    <div className="font-medium">{person.department}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Position</div>
                    <div className="font-medium">{person.position}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Employment Type</div>
                    <span className="inline-flex items-center px-3 py-1 bg-muted rounded-full text-sm mt-1 whitespace-nowrap">
                      {person.employmentType}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Hire Date</div>
                    <div className="font-medium">{formatDateToDDMMYYYY(person.hireDate)}</div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    {person.email}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    {person.phone}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {person.officeLocation}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onEdit(person)}
                    className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete ${person.firstName} ${person.lastName}?`)) {
                        onDelete(person.id);
                      }
                    }}
                    className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPersonnel.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No personnel found matching your criteria.</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

function StatusBadge({ status }: { status: Personnel['status'] }) {
  const statusStyles = {
    'Active': 'bg-secondary/20 text-secondary border-secondary/30',
    'On Leave': 'bg-accent/20 text-accent-foreground border-accent/30',
    'Inactive': 'bg-muted text-muted-foreground border-border'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm border whitespace-nowrap ${statusStyles[status]}`}>
      {status}
    </span>
  );
}