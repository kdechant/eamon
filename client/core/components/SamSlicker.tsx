import * as pluralize from "pluralize";
import type * as React from "react";
import { getAxios } from "../../main-hall/utils/api";
import type { PropsWithGame } from "../types";
import { formatStatBonus } from "../utils";

const SamSlicker: React.FC<PropsWithGame> = (props) => {
  // public constructor(props) {
  //   super(props);
  //   // the game object is created globally and gets added to the props here
  //   this.state = {
  //     game,
  //     // player_id: window.localStorage.getItem('player_id'),
  //     // uuid: window.localStorage.getItem('eamon_uuid'),
  //     // rating: {
  //     //   overall: null,
  //     //   combat: null,
  //     //   puzzle: null
  //     // }
  //   };
  // }

  // public componentDidMount() {
  //   const axios = getAxios();
  //   axios.get(`ratings.json?player_id=${game.player.id}&adventure_id=${game.id}&uuid=${this.state.uuid}`)
  //     .then(response => {
  //       if (response.data.length > 0) {
  //         this.setState({rating: response.data[0]});
  //       }
  //       setTimeout(() => { console.log(this.state)}, 50);
  //     })
  //     .catch(error => {
  //       game.after_sell_messages.push("Error loading rating!");
  //       console.error(error);
  //     });
  // }

  const sell = (artifact) => {
    console.log("sell", artifact);
    const game = props.game;
    const i = game.player.inventory.indexOf(artifact);
    game.player.inventory.splice(i, 1);
    game.player.profit += artifact.value;
    artifact.destroy();
    console.log("done with sell");
    props.setGameState(game);
  };

  const savePlayer = () => {
    const game = props.game;
    game.player.gold += game.player.profit;
    game.player.hardiness = game.player.base_stats.hardiness;
    game.player.agility = game.player.base_stats.agility;
    game.player.charisma = game.player.base_stats.charisma;
    const axios = getAxios();

    // const rating_data = {
    //   ...this.state.rating,
    //   uuid: this.state.uuid,
    //   player_id: this.state.player_id,
    //   adventure_id: this.state.game.id
    // };
    // axios.post(`ratings.json`, rating_data)
    //   .then(res => {
    const player_id = window.localStorage.getItem("player_id");
    axios
      .put(`players/${player_id}`, game.player)
      .then(() => {
        window.location.href = "/main-hall/hall";
      })
      .catch((error) => {
        game.after_sell_messages.push("Error saving player data!");
        props.setGameState(game);
        console.error(error);
      });
    // }).catch(err => {
    //   game.after_sell_messages.push("Error saving rating!");
    //   console.error(err);
    // }
    // );
  };
  //
  // private updateRating = (type, value) => {
  //   const axios = getAxios();
  //   const rating = { ...this.state.rating };
  //   rating[type] = value;
  //   this.setState({rating});
  // };

  const game = props.game;
  const weapons = game.player.inventory.filter((x) => x.is_weapon);

  if (weapons.length > 4) {
    return (
      <div className="sell-items">
        <p>
          As you enter the Main Hall, {game.lwm_name} approaches you and says, &quot;You have too many weapons to keep
          them all. Four is the legal limit.&quot;
        </p>
        <p>Your weapons are:</p>
        <table className="table artifacts-list">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Damage</th>
              <th>&nbsp;</th>
              <th>Value</th>
              <th>&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {weapons.map((artifact) => {
              const icon_url = "/static/images/ravenmore/128/" + artifact.getIcon() + ".png";
              const bonuses = [];
              if (artifact.weapon_odds) {
                bonuses.push(`${formatStatBonus(artifact.weapon_odds)}% to hit`);
              }
              if (artifact.data?.hd) {
                bonuses.push(`${formatStatBonus(artifact.data?.hd)} HD`);
              }
              if (artifact.data?.ag) {
                bonuses.push(`${formatStatBonus(artifact.data?.ag)} AG`);
              }
              if (artifact.data?.ch) {
                bonuses.push(`${formatStatBonus(artifact.data?.ch)} CH`);
              }
              return (
                <tr className="artifact" key={artifact.id}>
                  <td>{artifact.name}</td>
                  <td className="weapon-icon">
                    <img src={icon_url} alt={artifact.getTypeName()} title={artifact.getTypeName()} />
                  </td>
                  <td>
                    {artifact.dice}d{artifact.sides} {formatStatBonus(artifact.data?.damage)}
                  </td>
                  <td>
                    {bonuses.map((bonus) => (
                      <span key={bonus} className="artifact-info me-4">
                        {bonus}
                      </span>
                    ))}
                  </td>
                  <td>{artifact.value} gp</td>
                  <td>
                    <button type="button" className="btn btn-primary" onClick={() => sell(artifact)}>
                      Sell
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  // build the rating buttons
  // const ratingButtons = (
  //   <div className="container sell-items">
  //     <div className="row">
  //       <div className="ratings col-md-6 offset-md-3 p-2">
  //         <h3>Rate this adventure</h3>
  //         <p>What did you think of this adventure overall?</p>
  //         <p>
  //           {[1,2,3,4,5].map(i => (
  //             <a key={i}
  //                onClick={() => this.updateRating('overall', i)}
  //                className={this.state.rating.overall >= i ? 'active' : 'inactive'}>
  //               <img src="/static/images/ravenmore/128/star.png" alt={"Star " + i} />
  //             </a>
  //           ))}
  //         </p>
  //         <p>How would you rate the difficulty of combat?</p>
  //         <p>
  //           {[1,2,3,4,5].map(i => (
  //             <a key={i}
  //                onClick={() => this.updateRating('combat', i)}
  //                className={this.state.rating.combat >= i ? 'active' : ''}>
  //               <img src="/static/images/ravenmore/128/sword.png" alt={"Sword " + i} />
  //             </a>
  //           ))}
  //         </p>
  //         <p>How would you rate the difficulty of the puzzles?</p>
  //           {[1,2,3,4,5].map(i => (
  //             <a key={i}
  //                onClick={() => this.updateRating('puzzle', i)}
  //                className={this.state.rating.puzzle >= i ? 'active' : ''}>
  //               <img src="/static/images/ravenmore/128/tome.png" alt={"Book " + i} />
  //             </a>
  //           ))}
  //       </div>
  //     </div>
  //   </div>
  // );

  let exitButtons = (
    <div>
      {/*{ratingButtons}*/}
      <button className="btn btn-primary" onClick={savePlayer}>
        Save and go to main hall
      </button>
    </div>
  );
  if (game.demo) {
    exitButtons = (
      <div>
        {/*{ratingButtons}*/}
        <p>You have completed the adventure with the demo character. The demo character cannot be saved.</p>
        <p>
          <button
            className="btn btn-primary mr-2"
            onClick={() => {
              window.location.href = "/main-hall";
            }}
          >
            Create your own character
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              window.location.href = "/adventure-list";
            }}
          >
            Back to adventure list
          </button>
        </p>
      </div>
    );
  }

  const profit = game.player.profit.toLocaleString();
  const money_name = pluralize.plural(game.money_name, game.player.profit);
  return (
    <div>
      {game.ss_effect && (
        <>
          <p>{game.effects.get(game.ss_effect).text}</p>
          <p>
            You receive {profit} {money_name} total.
          </p>
        </>
      )}
      {!game.ss_effect && (
        <>
          <p>
            When you reach the main hall, you deliver your goods to {game.ss_name}, the local buyer for such things. He
            examines your items and pays you what they are worth...
          </p>
          <p>
            He pays you {profit} {money_name} total.
          </p>
        </>
      )}

      {/* messages that appear after the sale completes, like "the rebels reward you for killing darth vader" */}
      {game.after_sell_messages.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}

      {exitButtons}
    </div>
  );
};

export default SamSlicker;
