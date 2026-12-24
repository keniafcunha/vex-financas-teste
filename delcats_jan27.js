(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(state.delcatsJan27)return;
 state.cats=[];
 if(state.budgets)state.budgets=[];
 state.delcatsJan27=true;
 save();
 if(typeof toast==='function')toast('Todas as categorias foram excluídas ✓');
 render();
}catch(e){}
})();