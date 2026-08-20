gdjs.Help_32SceneCode = {};
gdjs.Help_32SceneCode.localVariables = [];
gdjs.Help_32SceneCode.idToCallbackMap = new Map();
gdjs.Help_32SceneCode.GDHelp_9595textObjects1= [];
gdjs.Help_32SceneCode.GDHelp_9595textObjects2= [];
gdjs.Help_32SceneCode.GDHomeObjects1= [];
gdjs.Help_32SceneCode.GDHomeObjects2= [];
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1= [];
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects2= [];
gdjs.Help_32SceneCode.GDsmall_9595shipObjects1= [];
gdjs.Help_32SceneCode.GDsmall_9595shipObjects2= [];
gdjs.Help_32SceneCode.GDstarsObjects1= [];
gdjs.Help_32SceneCode.GDstarsObjects2= [];
gdjs.Help_32SceneCode.GDMoneyObjects1= [];
gdjs.Help_32SceneCode.GDMoneyObjects2= [];
gdjs.Help_32SceneCode.GDbackgroundObjects1= [];
gdjs.Help_32SceneCode.GDbackgroundObjects2= [];
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects1= [];
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects2= [];
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects1= [];
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects2= [];


gdjs.Help_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "20. Scanning the Unknown (Loop).mp3", true, 50, 1);
}
{gdjs.evtTools.input.showCursor(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main Menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.Help_32SceneCode.GDHomeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Help_32SceneCode.GDHomeObjects1.length;i<l;++i) {
    if ( gdjs.Help_32SceneCode.GDHomeObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Help_32SceneCode.GDHomeObjects1[k] = gdjs.Help_32SceneCode.GDHomeObjects1[i];
        ++k;
    }
}
gdjs.Help_32SceneCode.GDHomeObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main Menu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(18).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("controlBasedHelpText"), gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1);
{for(var i = 0, len = gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1.length ;i < len;++i) {
    gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1[i].getBehavior("Text").setText("Controls:\nW - to move towards the mouse\nS - to move away from the mouse\nA - Strafe Left/Clockwise\nD - Strafe Right/Anti-clockwise\nLeft Mouse Button - Shoots\n1 - Selects cannons (Fastest Firerate, lowest damage)\n2 - Selects Plasma blasters (Slower but stronger)\n3 - Selects Missile launcher\n4 - Selects Destructor ray (Slowest, extreme damage)\nP - opens Shop\nEsc - Closes Shop/Returns to main menu from help screen");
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
gdjs.copyArray(runtimeScene.getObjects("controlBasedHelpText"), gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1);
{for(var i = 0, len = gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1.length ;i < len;++i) {
    gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1[i].getBehavior("Text").setText("Controls:\nLeft stick controls movement\nRight stick controls the direction of the ship or Aim\nFor mobile the ship auto shoots\n1 - Selects cannons (Fastest Firerate, lowest damage)\n2 - Selects Plasma blasters (Slower but stronger)\n3 - Selects Missile launcher\n4 - Selects Destructor ray (Slowest, extreme damage)\nTrolley - opens Shop\n<= Pauses the game and returns to menu\nX - Quits the game to the main menu");
}
}
}

}


};

gdjs.Help_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Help_32SceneCode.GDHelp_9595textObjects1.length = 0;
gdjs.Help_32SceneCode.GDHelp_9595textObjects2.length = 0;
gdjs.Help_32SceneCode.GDHomeObjects1.length = 0;
gdjs.Help_32SceneCode.GDHomeObjects2.length = 0;
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1.length = 0;
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects2.length = 0;
gdjs.Help_32SceneCode.GDsmall_9595shipObjects1.length = 0;
gdjs.Help_32SceneCode.GDsmall_9595shipObjects2.length = 0;
gdjs.Help_32SceneCode.GDstarsObjects1.length = 0;
gdjs.Help_32SceneCode.GDstarsObjects2.length = 0;
gdjs.Help_32SceneCode.GDMoneyObjects1.length = 0;
gdjs.Help_32SceneCode.GDMoneyObjects2.length = 0;
gdjs.Help_32SceneCode.GDbackgroundObjects1.length = 0;
gdjs.Help_32SceneCode.GDbackgroundObjects2.length = 0;
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects1.length = 0;
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects2.length = 0;
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects1.length = 0;
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects2.length = 0;

gdjs.Help_32SceneCode.eventsList0(runtimeScene);
gdjs.Help_32SceneCode.GDHelp_9595textObjects1.length = 0;
gdjs.Help_32SceneCode.GDHelp_9595textObjects2.length = 0;
gdjs.Help_32SceneCode.GDHomeObjects1.length = 0;
gdjs.Help_32SceneCode.GDHomeObjects2.length = 0;
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects1.length = 0;
gdjs.Help_32SceneCode.GDcontrolBasedHelpTextObjects2.length = 0;
gdjs.Help_32SceneCode.GDsmall_9595shipObjects1.length = 0;
gdjs.Help_32SceneCode.GDsmall_9595shipObjects2.length = 0;
gdjs.Help_32SceneCode.GDstarsObjects1.length = 0;
gdjs.Help_32SceneCode.GDstarsObjects2.length = 0;
gdjs.Help_32SceneCode.GDMoneyObjects1.length = 0;
gdjs.Help_32SceneCode.GDMoneyObjects2.length = 0;
gdjs.Help_32SceneCode.GDbackgroundObjects1.length = 0;
gdjs.Help_32SceneCode.GDbackgroundObjects2.length = 0;
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects1.length = 0;
gdjs.Help_32SceneCode.GDVolume_9595ControlObjects2.length = 0;
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects1.length = 0;
gdjs.Help_32SceneCode.GDLeft_9595arrow_9595buttonObjects2.length = 0;


return;

}

gdjs['Help_32SceneCode'] = gdjs.Help_32SceneCode;
