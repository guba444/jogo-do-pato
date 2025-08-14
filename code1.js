gdjs.cena_322Code = {};
gdjs.cena_322Code.localVariables = [];
gdjs.cena_322Code.GDNewSpriteObjects1= [];
gdjs.cena_322Code.GDNewSpriteObjects2= [];


gdjs.cena_322Code.asyncCallback10422964 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.cena_322Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena sem título", false);
}gdjs.cena_322Code.localVariables.length = 0;
}
gdjs.cena_322Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.cena_322Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(15), (runtimeScene) => (gdjs.cena_322Code.asyncCallback10422964(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.cena_322Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.cena_322Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.cena_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.cena_322Code.GDNewSpriteObjects1.length = 0;
gdjs.cena_322Code.GDNewSpriteObjects2.length = 0;

gdjs.cena_322Code.eventsList1(runtimeScene);
gdjs.cena_322Code.GDNewSpriteObjects1.length = 0;
gdjs.cena_322Code.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['cena_322Code'] = gdjs.cena_322Code;
