gdjs.Main_32MenuCode = {};
gdjs.Main_32MenuCode.localVariables = [];
gdjs.Main_32MenuCode.idToCallbackMap = new Map();
gdjs.Main_32MenuCode.GDstartButtonObjects1= [];
gdjs.Main_32MenuCode.GDstartButtonObjects2= [];
gdjs.Main_32MenuCode.GDstartButtonObjects3= [];
gdjs.Main_32MenuCode.GDhelpButtonObjects1= [];
gdjs.Main_32MenuCode.GDhelpButtonObjects2= [];
gdjs.Main_32MenuCode.GDhelpButtonObjects3= [];
gdjs.Main_32MenuCode.GDquitButtonObjects1= [];
gdjs.Main_32MenuCode.GDquitButtonObjects2= [];
gdjs.Main_32MenuCode.GDquitButtonObjects3= [];
gdjs.Main_32MenuCode.GDlast_9595scoreObjects1= [];
gdjs.Main_32MenuCode.GDlast_9595scoreObjects2= [];
gdjs.Main_32MenuCode.GDlast_9595scoreObjects3= [];
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1= [];
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects2= [];
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects3= [];
gdjs.Main_32MenuCode.GDsmall_9595shipObjects1= [];
gdjs.Main_32MenuCode.GDsmall_9595shipObjects2= [];
gdjs.Main_32MenuCode.GDsmall_9595shipObjects3= [];
gdjs.Main_32MenuCode.GDstarsObjects1= [];
gdjs.Main_32MenuCode.GDstarsObjects2= [];
gdjs.Main_32MenuCode.GDstarsObjects3= [];
gdjs.Main_32MenuCode.GDMoneyObjects1= [];
gdjs.Main_32MenuCode.GDMoneyObjects2= [];
gdjs.Main_32MenuCode.GDMoneyObjects3= [];
gdjs.Main_32MenuCode.GDbackgroundObjects1= [];
gdjs.Main_32MenuCode.GDbackgroundObjects2= [];
gdjs.Main_32MenuCode.GDbackgroundObjects3= [];
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects1= [];
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects2= [];
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects3= [];
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects1= [];
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects2= [];
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects3= [];


gdjs.Main_32MenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(19).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(19).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


};gdjs.Main_32MenuCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("last_score"), gdjs.Main_32MenuCode.GDlast_9595scoreObjects1);
{gdjs.evtTools.sound.playMusic(runtimeScene, "7. Awakening the Relic (Loop).mp3", true, 50, 1);
}
{for(var i = 0, len = gdjs.Main_32MenuCode.GDlast_9595scoreObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDlast_9595scoreObjects1[i].hide();
}
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("startButton"), gdjs.Main_32MenuCode.GDstartButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDstartButtonObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDstartButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDstartButtonObjects1[k] = gdjs.Main_32MenuCode.GDstartButtonObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDstartButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Main_32MenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("helpButton"), gdjs.Main_32MenuCode.GDhelpButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDhelpButtonObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDhelpButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDhelpButtonObjects1[k] = gdjs.Main_32MenuCode.GDhelpButtonObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDhelpButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Help Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("quitButton"), gdjs.Main_32MenuCode.GDquitButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDquitButtonObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDquitButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDquitButtonObjects1[k] = gdjs.Main_32MenuCode.GDquitButtonObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDquitButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(15).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26218828);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("last_score"), gdjs.Main_32MenuCode.GDlast_9595scoreObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDlast_9595scoreObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDlast_9595scoreObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Main_32MenuCode.GDlast_9595scoreObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDlast_9595scoreObjects1[i].getBehavior("Text").setText("Last Score: " + gdjs.evtTools.common.toString(gdjs.evtTools.common.roundTo(runtimeScene.getGame().getVariables().getFromIndex(15).getAsNumber(), 2) * 100));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("background"), gdjs.Main_32MenuCode.GDbackgroundObjects1);
gdjs.copyArray(runtimeScene.getObjects("small_ship"), gdjs.Main_32MenuCode.GDsmall_9595shipObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDbackgroundObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDbackgroundObjects1[i].rotate(0.1, runtimeScene);
}
}
{for(var i = 0, len = gdjs.Main_32MenuCode.GDsmall_9595shipObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDsmall_9595shipObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.Main_32MenuCode.GDsmall_9595shipObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDsmall_9595shipObjects1[i].rotate(100, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(18).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mobileControlsButton"), gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1[i].SetLabelTextOp("Mobile Controls Enabled", null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(18).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mobileControlsButton"), gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1[i].SetLabelTextOp("Mobile Controls Disabled", null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(19).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("startButton"), gdjs.Main_32MenuCode.GDstartButtonObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDstartButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDstartButtonObjects1[i].SetLabelTextOp("Resume", null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(19).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("startButton"), gdjs.Main_32MenuCode.GDstartButtonObjects1);
{for(var i = 0, len = gdjs.Main_32MenuCode.GDstartButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32MenuCode.GDstartButtonObjects1[i].SetLabelTextOp("Play", null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mobileControlsButton"), gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1[k] = gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(18));
}
}

}


};

gdjs.Main_32MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_32MenuCode.GDstartButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDstartButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDstartButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects1.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects2.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects3.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects1.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects2.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects3.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects1.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects2.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects3.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects1.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects2.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects3.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects3.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects1.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects2.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects3.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects1.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects2.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects3.length = 0;

gdjs.Main_32MenuCode.eventsList1(runtimeScene);
gdjs.Main_32MenuCode.GDstartButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDstartButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDstartButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDhelpButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDquitButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects1.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects2.length = 0;
gdjs.Main_32MenuCode.GDlast_9595scoreObjects3.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDmobileControlsButtonObjects3.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects1.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects2.length = 0;
gdjs.Main_32MenuCode.GDsmall_9595shipObjects3.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects1.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects2.length = 0;
gdjs.Main_32MenuCode.GDstarsObjects3.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects1.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects2.length = 0;
gdjs.Main_32MenuCode.GDMoneyObjects3.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDbackgroundObjects3.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects1.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects2.length = 0;
gdjs.Main_32MenuCode.GDVolume_9595ControlObjects3.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects1.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects2.length = 0;
gdjs.Main_32MenuCode.GDLeft_9595arrow_9595buttonObjects3.length = 0;


return;

}

gdjs['Main_32MenuCode'] = gdjs.Main_32MenuCode;
