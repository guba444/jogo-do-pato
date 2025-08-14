gdjs.Cena_32sem_32t_237tuloCode = {};
gdjs.Cena_32sem_32t_237tuloCode.localVariables = [];
gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects2= [];


gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects = Hashtable.newFrom({"pato": gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects = Hashtable.newFrom({"pato": gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDb_959595225uObjects1Objects = Hashtable.newFrom({"báu": gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects = Hashtable.newFrom({"pato": gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDb_959595225uObjects1Objects = Hashtable.newFrom({"báu": gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects = Hashtable.newFrom({"pato": gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDvil_959595227oObjects1Objects = Hashtable.newFrom({"vilão": gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1);
gdjs.copyArray(runtimeScene.getObjects("pato"), gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontuaçãotexto"), gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(1).add(3);
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1[i].getBehavior("Text").setText("pontuação: " + runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("báu"), gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1);
gdjs.copyArray(runtimeScene.getObjects("pato"), gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDb_959595225uObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1[i].getBehavior("Animation").setAnimationName(gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1[i].getBehavior("Animation").getAnimationName() + ("Captura_de_tela_2025-08-12_163206-removebg-preview"));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("báu"), gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1);
gdjs.copyArray(runtimeScene.getObjects("pato"), gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDb_959595225uObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "cena 2", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("pato"), gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1);
gdjs.copyArray(runtimeScene.getObjects("vilão"), gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpatoObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDvil_959595227oObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9480980);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1[i].setX(101);
}
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1[i].setY(686);
}
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cena_32sem_32t_237tuloCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects2.length = 0;

gdjs.Cena_32sem_32t_237tuloCode.eventsList0(runtimeScene);
gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpatoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvil_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontua_95231_95227otextoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDb_95225uObjects2.length = 0;


return;

}

gdjs['Cena_32sem_32t_237tuloCode'] = gdjs.Cena_32sem_32t_237tuloCode;
