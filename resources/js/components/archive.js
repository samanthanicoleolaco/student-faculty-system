var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('./Router').default;
var Sidebar = require('./common/Sidebar');

require('../../sass/archive.scss');
require('../../sass/dashboard.scss');

function Archive() {
  var useState = React.useState;
  var useEffect = React.useEffect;

  var navItems = (Router && Router.navItems) ? Router.navItems : [];

  // Demo stats and rows (static for now)
  var stats = {
    total: 4,
    students: 2,
    faculty: 2,
    month: 0
  };

  var [query, setQuery] = useState('');
  var [type, setType] = useState('all');
  var [status, setStatus] = useState('all');

  var rows = [
    { id: 'STU001', name: 'John Michael Doe', email: 'john.doe@student.edu', type: 'Student', details: 'Computer Science\n4th Year', status: 'Graduated', date: 'Jul 15, 2024' },
    { id: 'STU002', name: 'Sarah Jane Wilson', email: 'sarah.wilson@student.edu', type: 'Student', details: 'Engineering\n2nd Year', status: 'Transferred', date: 'Jun 20, 2024' },
    { id: 'FAC001', name: 'Maria Elena Garcia', email: 'maria.garcia@faculty.edu', type: 'Faculty', details: 'Instructor\nNursing', status: 'Retired', date: 'May 30, 2024' },
    { id: 'FAC002', name: 'Robert Smith', email: 'robert.smith@faculty.edu', type: 'Faculty', details: 'Instructor\nBusiness', status: 'Resign', date: 'Apr 15, 2024' }
  ];

  function icon(name, props){
    var cls=(props&&props.className)||'';
    switch(name){
      case 'box':
        return React.createElement('svg',{className:'icon '+cls,width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'m21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16'}),
          React.createElement('path',{d:'M3.3 7L12 12l8.7-5'}),
          React.createElement('path',{d:'M12 22V12'})
        );
      case 'search':
        return React.createElement('svg',{className:'icon '+cls,width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('circle',{cx:11,cy:11,r:8}),
          React.createElement('path',{d:'m21 21-4.3-4.3'})
        );
      case 'layout-dashboard':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('rect',{width:7,height:9,x:3,y:3,rx:1}),
          React.createElement('rect',{width:7,height:5,x:14,y:3,rx:1}),
          React.createElement('rect',{width:7,height:9,x:14,y:12,rx:1}),
          React.createElement('rect',{width:7,height:5,x:3,y:16,rx:1})
        );
      case 'users':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'}),
          React.createElement('circle',{cx:9,cy:7,r:4}),
          React.createElement('path',{d:'M22 21v-2a4 4 0 0 0-3-3.87'}),
          React.createElement('path',{d:'M16 3.13a4 4 0 0 1 0 7.75'})
        );
      case 'archive':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('rect',{width:20,height:5,x:2,y:3,rx:1}),
          React.createElement('path',{d:'m4 8 16 0v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z'}),
          React.createElement('path',{d:'m10 12 4 0'})
        );
      case 'file-text':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z'}),
          React.createElement('path',{d:'M14 2v4a2 2 0 0 0 2 2h4'}),
          React.createElement('path',{d:'M10 9H8'}),
          React.createElement('path',{d:'M16 13H8'}),
          React.createElement('path',{d:'M16 17H8'})
        );
      case 'settings':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'}),
          React.createElement('circle',{cx:12,cy:12,r:3})
        );
      case 'user-circle':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('circle',{cx:12,cy:12,r:10}),
          React.createElement('circle',{cx:12,cy:10,r:3}),
          React.createElement('path',{d:'M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662'})
        );
      case 'user':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'}),
          React.createElement('circle',{cx:12,cy:7,r:4})
        );
      case 'log-out':
        return React.createElement('svg',{className:'icon '+cls,width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},
          React.createElement('path',{d:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'}),
          React.createElement('polyline',{points:'16,17 21,12 16,7'}),
          React.createElement('line',{x1:21,y1:12,x2:9,y2:12})
        );
      default:
        return React.createElement('span',null);
    }
  }

  function Nav(){
    // Use the official Sidebar used on Dashboard
    return React.createElement(Sidebar, { isOpen: true });
  }

  function StatCard(props){
    return React.createElement('div',{className:'stat-card'},
      React.createElement('div',{className:'stat-label'}, props.label),
      React.createElement('div',{className:'stat-value'}, props.value)
    );
  }

  function FilterBar(){
    return React.createElement('div',{className:'filters'},
      React.createElement('div',{className:'filters-title'},
        icon('search',{className:'search-icon'}),
        React.createElement('span',null,'Filters & Search')
      ),
      React.createElement('div',{className:'filters-row'},
        React.createElement('div',{className:'search'},
          React.createElement('input',{
            placeholder:'Search by name, email, or ID...',
            value:query,
            onChange:function(e){ setQuery(e.target.value); }
          })
        ),
        React.createElement('select',{value:type,onChange:function(e){ setType(e.target.value); }},
          React.createElement('option',{value:'all'},'All types'),
          React.createElement('option',{value:'student'},'Students'),
          React.createElement('option',{value:'faculty'},'Faculty')
        ),
        React.createElement('select',{value:status,onChange:function(e){ setStatus(e.target.value); }},
          React.createElement('option',{value:'all'},'All Statuses'),
          React.createElement('option',{value:'Graduated'},'Graduated'),
          React.createElement('option',{value:'Transferred'},'Transferred'),
          React.createElement('option',{value:'Retired'},'Retired'),
          React.createElement('option',{value:'Resign'},'Resign')
        ),
        React.createElement('button',{className:'clear', onClick:function(){ setQuery(''); setType('all'); setStatus('all'); }}, 'Clear Filters')
      )
    );
  }

  function Table(){
    function Row(r, idx){
      var show = (!query || (r.name+" "+r.email+" "+r.id).toLowerCase().includes(query.toLowerCase())) &&
                 (type==='all' || r.type.toLowerCase()===type) &&
                 (status==='all' || r.status===status);
      if(!show) return null;
      return React.createElement('tr',{key:idx},
        React.createElement('td',null,r.id),
        React.createElement('td',null,
          React.createElement('div',{className:'name'}, r.name),
          React.createElement('div',{className:'sub'}, r.email)
        ),
        React.createElement('td',null,
          React.createElement('span',{className:'pill type-'+r.type.toLowerCase()}, r.type)
        ),
        React.createElement('td',null,
          React.createElement('div',null, r.details.split('\n')[0]),
          React.createElement('div',{className:'sub'}, r.details.split('\n')[1] || '')
        ),
        React.createElement('td',null,
          React.createElement('span',{className:'pill status'}, r.status)
        ),
        React.createElement('td',null,r.date),
        React.createElement('td',null,
          React.createElement('button',{className:'icon-btn', title:'Restore'},'⟳'),
          React.createElement('button',{className:'icon-btn danger', title:'Delete'},'🗑')
        )
      );
    }

    return React.createElement('div',{className:'table-card'},
      React.createElement('div',{className:'table-title'}, 'Achive Records ('+rows.length+')'),
      React.createElement('div',{className:'table-wrap'},
        React.createElement('table',null,
          React.createElement('thead',null,
            React.createElement('tr',null,
              React.createElement('th',null,'ID'),
              React.createElement('th',null,'Name'),
              React.createElement('th',null,'Type'),
              React.createElement('th',null,'Details'),
              React.createElement('th',null,'Status'),
              React.createElement('th',null,'Archived Date'),
              React.createElement('th',null,'Actions')
            )
          ),
          React.createElement('tbody',null, rows.map(Row))
        )
      )
    );
  }

  return React.createElement('div',{className:'edu-dashboard'},
    React.createElement(Nav,null),
    React.createElement('main',{className:'edu-main'},
      React.createElement('header',{className:'page-header'},
        React.createElement('h1',null,'Archive'),
        React.createElement('div',{className:'spacer'})
      ),
      React.createElement('section',{className:'hero'},
        React.createElement('div',{className:'hero-left'},
          React.createElement('h2',null,'Archive Management ', React.createElement('span',{className:'emoji'},'📦')),
          React.createElement('p',null,'Manage archived student and faculty records')
        ),
        React.createElement('div',{className:'hero-right'},
          React.createElement('div',{className:'total-box'},
            React.createElement('div',{className:'total-label'},'Total Archived'),
            React.createElement('div',{className:'total-value'}, String(stats.total))
          )
        )
      ),
      React.createElement('section',{className:'stats-row'},
        React.createElement(StatCard,{label:'Total Archived', value:String(stats.total)}),
        React.createElement(StatCard,{label:'Archived Students', value:String(stats.students)}),
        React.createElement(StatCard,{label:'Archived Faculty', value:String(stats.faculty)}),
        React.createElement(StatCard,{label:'This Month', value:String(stats.month)})
      ),
      React.createElement(FilterBar,null),
      React.createElement(Table,null)
    )
  );
}

if (document.getElementById('archive-root')) {
  ReactDOM.render(React.createElement(Archive), document.getElementById('archive-root'));
}
